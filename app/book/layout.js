import { createRouteMetadata } from '@/lib/site-metadata';

export const metadata = createRouteMetadata({
	title: 'Tickets and Booking',
	description: 'View current TEDx Farook College ticket availability and booking information.',
	path: '/book',
});

export default function BookLayout({ children }) {
	return children;
}
