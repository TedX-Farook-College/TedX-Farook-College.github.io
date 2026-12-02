'use client';

import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTopButton() {
	const [isVisible, setIsVisible] = useState(false);

	useEffect(() => {
		let frameId = null;

		const updateVisibility = () => {
			if (frameId !== null) return;

			frameId = window.requestAnimationFrame(() => {
				const maxScroll =
					document.documentElement.scrollHeight - window.innerHeight;
				const threshold = Math.min(window.innerHeight, maxScroll * 0.5);
				setIsVisible(maxScroll > 0 && window.scrollY >= threshold);
				frameId = null;
			});
		};

		updateVisibility();
		window.addEventListener('scroll', updateVisibility, { passive: true });
		window.addEventListener('resize', updateVisibility, { passive: true });
		const resizeObserver = new ResizeObserver(updateVisibility);
		resizeObserver.observe(document.documentElement);

		return () => {
			window.removeEventListener('scroll', updateVisibility);
			window.removeEventListener('resize', updateVisibility);
			resizeObserver.disconnect();
			if (frameId !== null) window.cancelAnimationFrame(frameId);
		};
	}, []);

	const scrollToTop = () => {
		const prefersReducedMotion = window.matchMedia(
			'(prefers-reduced-motion: reduce)',
		).matches;

		window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
	};

	return (
		<button
			type="button"
			aria-label="Back to top"
			aria-hidden={!isVisible}
			tabIndex={isVisible ? 0 : -1}
			onClick={scrollToTop}
			className={`fixed bottom-6 right-5 z-[100] flex size-12 items-center justify-center rounded-full border border-red-400/40 bg-red-600 text-white shadow-[0_8px_30px_rgba(220,38,38,0.3)] transition-[opacity,transform,visibility,background-color] duration-300 hover:bg-red-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black sm:bottom-8 sm:right-8 ${isVisible
				? 'back-to-top-floating visible translate-y-0 opacity-100'
				: 'invisible translate-y-3 opacity-0'
				}`}
		>
			<ArrowUp aria-hidden="true" className="size-5" strokeWidth={2.5} />
		</button>
	);
}
