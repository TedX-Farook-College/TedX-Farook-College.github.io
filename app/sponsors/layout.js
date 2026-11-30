import { createRouteMetadata } from '@/lib/site-metadata';

export const metadata = createRouteMetadata({
	title: 'Sponsors',
	description: 'Meet the partners supporting TEDx Farook College and its community of ideas.',
	path: '/sponsors',
});

export default function SponsorsLayout({ children }) {
	return children;
}
