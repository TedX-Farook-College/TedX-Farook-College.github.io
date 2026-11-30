'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import LoadingPortal from '@/components/main/LoadingPortal';

const imageWaitRoutes = new Set(['/season-1', '/season-2', '/season-3']);

function waitForVisibleImages() {
	return new Promise((resolve) => {
		requestAnimationFrame(() => {
			const images = Array.from(document.images).filter((image) => {
				const bounds = image.getBoundingClientRect();
				const isVisible = bounds.bottom > 0 && bounds.top < window.innerHeight;
				return isVisible;
			});

			Promise.all(
				images.map((image) => {
					const loaded = image.complete
						? Promise.resolve()
						: new Promise((imageLoaded) => {
							image.addEventListener('load', imageLoaded, { once: true });
							image.addEventListener('error', imageLoaded, { once: true });
						});
					return loaded.then(() => image.decode?.()).catch(() => undefined);
				})
			).then(resolve);
		});
	});
}

export default function NavigationLoading({ children }) {
	const pathname = usePathname();
	const [isLoading, setIsLoading] = useState(true);
	const fallbackTimeout = useRef(null);

	useEffect(() => {
		if (!isLoading) {
			return;
		}

		const previousOverflow = document.documentElement.style.overflow;
		document.documentElement.style.overflow = 'hidden';

		return () => {
			document.documentElement.style.overflow = previousOverflow;
		};
	}, [isLoading]);

	useEffect(() => {
		window.clearTimeout(fallbackTimeout.current);
		let cancelled = false;

		if (!imageWaitRoutes.has(pathname)) {
			setIsLoading(false);
			return;
		}

		setIsLoading(true);
		const imageWaitTimeout = window.setTimeout(() => {
			if (!cancelled) setIsLoading(false);
		}, 15000);

		waitForVisibleImages().then(() => {
			window.clearTimeout(imageWaitTimeout);
			if (!cancelled) setIsLoading(false);
		});

		return () => {
			cancelled = true;
			window.clearTimeout(imageWaitTimeout);
		};
	}, [pathname]);

	useEffect(
		() => () => window.clearTimeout(fallbackTimeout.current),
		[]
	);

	function handleNavigation(event) {
		if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
			return;
		}

		const link = event.target.closest('a');
		if (!link || link.target === '_blank' || link.hasAttribute('download')) {
			return;
		}

		const destination = new URL(link.href, window.location.href);
		if (
			destination.origin !== window.location.origin ||
			(destination.pathname === window.location.pathname &&
				destination.search === window.location.search)
		) {
			return;
		}

		setIsLoading(true);
		window.clearTimeout(fallbackTimeout.current);
		fallbackTimeout.current = window.setTimeout(() => setIsLoading(false), 10000);
	}

	return (
		<div onClickCapture={handleNavigation}>
			{children}
			{isLoading && <LoadingPortal />}
		</div>
	);
}
