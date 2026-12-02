import Image from 'next/image';
import Link from 'next/link';
import {
	FaFacebookF,
	FaInstagram,
	FaLinkedinIn,
} from 'react-icons/fa';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

const siteLinks = [
	{ name: 'Home', href: '/' },
	{ name: 'About', href: '/about' },
	{ name: 'Speakers', href: '/speakers' },
	{ name: 'Sponsors', href: '/sponsors' },
	{ name: 'Gallery', href: '/gallery' },
	{ name: 'Contact', href: '/contact' },
];

const seasonLinks = [
	{ name: 'Season 1', href: '/season-1' },
	{ name: 'Season 2', href: '/season-2' },
	{ name: 'Season 3', href: '/season-3' },
];

const socialLinks = [
	{
		name: 'Facebook',
		href: 'https://www.facebook.com/profile.php?id=100087998305483',
		icon: FaFacebookF,
	},
	{
		name: 'Instagram',
		href: 'https://www.instagram.com/tedx.farookcollege',
		icon: FaInstagram,
	},
	{
		name: 'LinkedIn',
		href: 'https://www.linkedin.com/company/tedxfarookcollege/',
		icon: FaLinkedinIn,
	},
];

export default function Footer() {
	return (
		<footer className="relative overflow-hidden border-t border-white/10 bg-[#080808] text-white">
			<div
				aria-hidden="true"
				className="pointer-events-none absolute -left-40 -top-48 size-96 rounded-full bg-red-700/10 blur-[130px]"
			/>

			<div className="relative mx-auto max-w-7xl px-6 pb-7 pt-14 sm:px-10 md:pt-16 lg:px-12">
				<div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr] lg:gap-16">
					<section aria-labelledby="footer-brand-heading">
						<Link
							href="/"
							className="inline-flex rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
							aria-label="TEDx Farook College home"
						>
							<Image
								src="/images/tedx-logo/logo-white.webp"
								alt="TEDx Farook College"
								width={180}
								height={54}
								className="h-auto w-40 sm:w-44"
							/>
						</Link>
						<h2 id="footer-brand-heading" className="sr-only">
							TEDx Farook College
						</h2>
						<p className="mt-5 max-w-sm text-sm leading-7 text-white/55">
							Ideas worth spreading, shared from Farook College with the
							thinkers and creators of Malabar.
						</p>
						<div className="mt-6 flex items-center gap-3">
							{socialLinks.map(({ name, href, icon: Icon }) => (
								<a
									key={name}
									href={href}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`TEDx Farook College on ${name}`}
									className="flex size-10 items-center justify-center rounded-full border border-white/10 text-white/65 transition-colors hover:border-red-500/60 hover:bg-red-500/10 hover:text-red-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
								>
									<Icon aria-hidden="true" className="text-sm" />
								</a>
							))}
						</div>
					</section>

					<nav aria-labelledby="footer-links-heading">
						<h2
							id="footer-links-heading"
							className="text-xs font-semibold tracking-[0.2em] text-white/85"
						>
							EXPLORE
						</h2>
						<ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
							{siteLinks.map(({ name, href }) => (
								<li key={name}>
									<Link
										href={href}
										className="group inline-flex items-center gap-1.5 text-sm text-white/55 transition-colors hover:text-white focus-visible:outline-none focus-visible:text-red-400"
									>
										{name}
										<ArrowUpRight
											aria-hidden="true"
											className="size-3 text-red-500 opacity-0 transition-opacity group-hover:opacity-100"
										/>
									</Link>
								</li>
							))}
						</ul>
						<h3 className="mt-7 text-[10px] font-semibold tracking-[0.2em] text-white/35">
							PAST SEASONS
						</h3>
						<ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
							{seasonLinks.map(({ name, href }) => (
								<li key={name}>
									<Link
										href={href}
										className="text-sm text-white/55 transition-colors hover:text-red-400 focus-visible:outline-none focus-visible:text-red-400"
									>
										{name}
									</Link>
								</li>
							))}
						</ul>
					</nav>

					<section aria-labelledby="footer-contact-heading">
						<h2
							id="footer-contact-heading"
							className="text-xs font-semibold tracking-[0.2em] text-white/85"
						>
							GET IN TOUCH
						</h2>
						<ul className="mt-5 space-y-4 text-sm leading-6 text-white/55">
							<li className="flex items-start gap-3">
								<MapPin aria-hidden="true" className="mt-1 size-4 shrink-0 text-red-500" />
								<span>Farook College (Autonomous), Calicut</span>
							</li>
							<li className="flex items-start gap-3">
								<Mail aria-hidden="true" className="mt-1 size-4 shrink-0 text-red-500" />
								<a
									href="mailto:contacttedxfarook@gmail.com"
									className="break-all transition-colors hover:text-white focus-visible:outline-none focus-visible:text-red-400"
								>
									contacttedxfarook@gmail.com
								</a>
							</li>
							<li className="flex items-start gap-3">
								<Phone aria-hidden="true" className="mt-1 size-4 shrink-0 text-red-500" />
								<div className="flex flex-col gap-1">
									<a href="tel:+918848980780" className="transition-colors hover:text-white">
										Amal Hussain K: +91 8848980780
									</a>
									<a href="tel:+917799001001" className="transition-colors hover:text-white">
										Aman Riyas: +91 7799001001
									</a>
								</div>
							</li>
						</ul>
					</section>
				</div>

				<div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-white/35 sm:flex-row sm:items-center sm:justify-center">
					<p>© {new Date().getFullYear()} TEDx Farook College. All rights reserved.</p>
					{/* <p className="tracking-[0.16em]">INDEPENDENTLY ORGANIZED TED EVENT</p> */}
				</div>
			</div>
		</footer>
	);
}
