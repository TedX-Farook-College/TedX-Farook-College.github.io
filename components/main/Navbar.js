'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { createPortal } from 'react-dom';
import { IoTicketOutline } from "react-icons/io5";

const Navbar = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [openDropdown, setOpenDropdown] = useState(null);
	const [mobileOpenDropdown, setMobileOpenDropdown] = useState(null);
	const [mobilePortalReady, setMobilePortalReady] = useState(false);
	const menuButtonRef = useRef(null);
	const mobileNavigationRef = useRef(null);

	const pathname = usePathname();
	const dropdownRef = useRef(null);

	useEffect(() => setMobilePortalReady(true), []);

	useEffect(() => {
		if (!isOpen || !mobileNavigationRef.current) return;

		const menuButton = menuButtonRef.current;
		const previousFocus = document.activeElement;
		const focusable = mobileNavigationRef.current.querySelectorAll('a[href], button:not([disabled])');
		focusable[0]?.focus();

		const handleKeyDown = (event) => {
			if (event.key === 'Escape') {
				event.preventDefault();
				setIsOpen(false);
				return;
			}

			if (event.key !== 'Tab') return;
			const items = mobileNavigationRef.current?.querySelectorAll('a[href], button:not([disabled])');
			if (!items?.length) return;
			const first = items[0];
			const last = items[items.length - 1];
			if (event.shiftKey && document.activeElement === first) {
				event.preventDefault();
				last.focus();
			} else if (!event.shiftKey && document.activeElement === last) {
				event.preventDefault();
				first.focus();
			}
		};

		document.addEventListener('keydown', handleKeyDown);
		return () => {
			document.removeEventListener('keydown', handleKeyDown);
			if (menuButton?.isConnected) menuButton.focus();
			else if (previousFocus instanceof HTMLElement) previousFocus.focus();
		};
	}, [isOpen, mobilePortalReady]);

	useEffect(() => {
		const handleClickOutside = (e) => {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(e.target)
			) {
				setOpenDropdown(null);
			}
		};

		if (openDropdown) {
			document.addEventListener('mousedown', handleClickOutside);
		}

		return () => {
			document.removeEventListener('mousedown', handleClickOutside);
		};
	}, [openDropdown]);

	const navItems = [
		{ label: 'Home', href: '/' },
		{ label: 'About', href: '/about' },
		{ label: 'Speakers', href: '/speakers' },
		{ label: 'Sponsors', href: '/sponsors' },
		{
			label: 'Seasons',
			children: [
				{ label: 'Season 1', href: '/season-1' },
				{ label: 'Season 2', href: '/season-2' },
				{ label: 'Season 3', href: '/season-3' },
			],
		},
		{ label: 'Gallery', href: '/gallery' },
		{ label: 'Contact', href: '/contact' },
	];

	const isActive = (item) => pathname === item.href;

	const toggleDropdown = (label) => {
		setOpenDropdown((prev) => (prev === label ? null : label));
	};

	const toggleMobileDropdown = (label) => {
		setMobileOpenDropdown((prev) => (prev === label ? null : label));
	};

	// ================= MOBILE PORTAL =================
	const mobileMenu =
		mobilePortalReady &&
		createPortal(
			<AnimatePresence>
				{isOpen && (
					<>
						{/* Overlay */}
						<motion.div
							initial={{ opacity: 0 }}
							animate={{ opacity: 1 }}
							exit={{ opacity: 0 }}
							className="fixed inset-0 bg-black/65 z-[1000]"
							onClick={() => setIsOpen(false)}
						/>


						{/* Sidebar */}
						<motion.div
							id="mobile-navigation"
							ref={mobileNavigationRef}
							role="dialog"
							aria-modal="true"
							aria-label="Mobile navigation"
							initial={{ x: '100%' }}
							animate={{ x: 0 }}
							exit={{ x: '100%' }}
							transition={{ duration: 0.3 }}
							className="fixed top-0 justify-end right-0 bottom-0 w-72 sm:w-80 bg-black border-l border-red-500/30 z-[1100] overflow-y-auto will-change-transform"
						>
							<div className="flex justify-end p-4">
								<button
									aria-label="Close navigation menu"
									onClick={() => setIsOpen(false)}
									className="text-white p-2 hover:bg-white/10 rounded-lg"
								>
									✕
								</button>
							</div>


							<ul className="flex flex-col gap-2 px-6 pb-6">
								{navItems.map((item) => {
									if (item.children) {
										return (
											<li key={item.label}>
												<button
													onClick={() =>
														toggleMobileDropdown(item.label)
													}
													aria-expanded={mobileOpenDropdown === item.label}
													aria-controls="mobile-seasons-menu"
													className="w-full flex justify-between items-center py-3 px-4 text-white/90 hover:bg-white/10 rounded-lg"
												>
													{item.label}
													<span
														className={`transition-transform ${mobileOpenDropdown === item.label
															? 'rotate-180'
															: ''
															}`}
													>
														▾
													</span>
												</button>

												<AnimatePresence>
													{mobileOpenDropdown === item.label && (
														<motion.div
															id="mobile-seasons-menu"
															initial={{ opacity: 0, height: 0 }}
															animate={{ opacity: 1, height: 'auto' }}
															exit={{ opacity: 0, height: 0 }}
															transition={{ duration: 0.2 }}
															className="pl-4"
														>
															<div className="border-l border-white/10 pl-4">
																{item.children.map((child) => (
																	<Link
																		prefetch={false}
																		key={child.href}
																		href={child.href}
																		onClick={() => setIsOpen(false)}
																		className="
																			block py-2 px-2 text-sm text-white/70
																			transition-all duration-200
																			hover:text-white
																			hover:translate-x-1
																			"
																	>
																		{child.label}
																	</Link>
																))}
															</div>
														</motion.div>
													)}
												</AnimatePresence>
											</li>
										);
									}

									return (
										<li key={item.href}>
											<Link
												prefetch={false}
												href={item.href}
												onClick={() => setIsOpen(false)}
												className={`block py-3 px-4 rounded-lg transition-colors ${isActive(item)
													? 'bg-red-500 text-white font-bold'
													: 'text-white/90 hover:bg-white/10'
													}`}
											>
												{item.label}
											</Link>
										</li>
									);
								})}
							</ul>
						</motion.div>
					</>
				)}
			</AnimatePresence>,
			document.body
		);

	return (
		<>
			{/* NAVBAR */}
			<nav
				className="
fixed top-4 inset-x-0 mx-auto
w-[95%] lg:w-[92%]
flex justify-between items-center
px-4 sm:px-8 md:px-12 lg:px-16 py-4
backdrop-blur-2xl bg-white/5
border border-white/10
shadow-[0_10px_40px_rgba(0,0,0,0.45)]
rounded-2xl
z-[1000]
"
			>
				{/* Logo */}
				<Link href="/" prefetch={false}>
					<Image
						width={240}
						height={40}
						priority
						src="/images/tedx-logo/logo-white.webp"
						alt="Logo"
						className="w-32 sm:w-40 md:w-48 lg:w-60"
						sizes="(min-width: 1024px) 240px, (min-width: 768px) 192px, (min-width: 640px) 160px, 128px"
					/>
				</Link>

				{/* Desktop Menu */}
				<ul className="hidden lg:flex sm:gap-4 md:gap-6 text-white/90">
					{navItems.map((item) => {
						if (item.children) {
							return (
								<li key={item.label} ref={dropdownRef} className="relative">
									<button
										onClick={() => toggleDropdown(item.label)}
										className="flex items-center gap-1 hover:text-white"
									>
										{item.label}
										<span
											className={`transition-transform ${openDropdown === item.label
												? 'rotate-180'
												: ''
												}`}
										>
											▾
										</span>
									</button>

									<AnimatePresence>
										{openDropdown === item.label && (
											<motion.div
												initial={{ opacity: 0, y: 14, scale: 0.95 }}
												animate={{ opacity: 1, y: 0, scale: 1 }}
												exit={{ opacity: 0, y: 14, scale: 0.95 }}
												transition={{ duration: 0.2, ease: 'easeOut' }}
												className="
													absolute top-10 left-0
													min-w-[200px]
													rounded-2xl
													overflow-hidden

													bg-white/10 backdrop-blur-2xl
													border border-white/20

													shadow-[0_20px_60px_rgba(0,0,0,0.6)]
													"
											>
												{/* soft glow top highlight */}
												<div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent pointer-events-none" />

												<div className="relative py-2">
													{item.children.map((child) => (
														<Link
															prefetch={false}
															key={child.href}
															href={child.href}
															onClick={() => setOpenDropdown(null)}
															className="
																group relative flex items-center
																px-5 py-3 text-sm text-white/80
																transition-all duration-200
																hover:text-white hover:bg-white/10
																"
														>
															{/* left indicator line */}
															<span className="absolute left-0 h-0 w-1 bg-red-500 group-hover:h-full transition-all duration-300 rounded-r" />

															<span className="ml-2 group-hover:translate-x-1 transition-transform duration-200">
																{child.label}
															</span>
														</Link>
													))}
												</div>
											</motion.div>
										)}
									</AnimatePresence>
								</li>
							);
						}

						return (
							<li key={item.href}>
								<Link
									prefetch={false}
									href={item.href}
									className={`hover:text-white ${isActive(item)
										? 'text-red-500 font-bold'
										: ''
										}`}
								>
									{item.label}
								</Link>
							</li>
						);
					})}
				</ul>
				<div>
					<a href="https://makemypass.com/event/tedxfarook-college-season-4" target="_blank" rel="noopener noreferrer">
						<button type="button" className="shrink-0 hidden lg:flex items-center justify-center whitespace-nowrap border border-red-500 bg-red-500 px-3 py-2 text-xs font-semibold text-white transition duration-300 hover:scale-105 hover:bg-transparent hover:text-red-500 rounded-full sm:px-5 sm:py-2.5 sm:text-sm md:text-lg lg:px-8 lg:py-3 lg:text-xl">
							Get Tickets <IoTicketOutline className="ml-2" size={20} />
						</button>
					</a>
				</div>

				{/* Mobile Button */}
				<button
					ref={menuButtonRef}
					aria-label="Open navigation menu"
					aria-expanded={isOpen}
					aria-controls="mobile-navigation"
					className="lg:hidden text-white"
					onClick={() => setIsOpen(true)}
				>
					☰
				</button>
			</nav>

			{/* MOBILE PORTAL */}
			{mobileMenu}
		</>
	);
};

export default Navbar;
