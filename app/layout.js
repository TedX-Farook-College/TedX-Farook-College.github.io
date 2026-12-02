import { GoogleAnalytics } from '@next/third-parties/google';
import NavigationLoading from '@/components/main/NavigationLoading';
import MotionPreferences from '@/components/main/MotionPreferences';
import BackToTopButton from '@/components/main/BackToTopButton';
import './globals.css';

export const metadata = {
	metadataBase: new URL('https://tedx.farookcollege.ac.in'),
	title: 'TEDxFC X4',
	description:
		'TEDx Farook College is an independently organized TED event serving as a hub of ideas and knowledge for the thinkers of Malabar.',
	keywords: [
		'TEDx',
		'Farook College',
		'Kerala',
		'Ideas',
		'Innovation',
		'Education',
	],
	authors: [{ name: 'TEDx Farook College' }],
	alternates: { canonical: 'https://tedx.farookcollege.ac.in/' },
	openGraph: {
		title: 'TedXFC X4 - Ideas Worth Spreading',
		description:
			'Join us for an unforgettable journey of innovation, inspiration.',
		url: 'https://tedx.farookcollege.ac.in',
		siteName: 'TEDx Farook College',
		images: [
			{
				url: '/web-page.webp',
				width: 1200,
				height: 630,
			},
		],
		type: 'website',
	},
	twitter: {
		card: 'summary_large_image',
		title: 'TedXFC X4',
		description:
			'Join us for innovation and inspiration.',
		images: ['/web-page.webp'],
	},
	robots: {
		index: true,
		follow: true,
	},
	icons: {
		icon: '/favicon.ico',
	},
};

export const viewport = {
	themeColor: '#ed2635',
};

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<head>
				<meta name="apple-mobile-web-app-title" content="TEDxFC" />
			</head>

			<body className="antialiased bg-black text-white">
				{/* ✅ GLOBAL SPACING FOR FIXED NAVBAR */}
				<main>
					<MotionPreferences>
						<NavigationLoading>{children}</NavigationLoading>
					</MotionPreferences>
				</main>
				<BackToTopButton />


				{/* ✅ Correct placement */}
				<GoogleAnalytics gaId="G-F4673C0949" />
			</body>
		</html>
	);
}
