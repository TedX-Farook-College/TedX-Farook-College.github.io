import { createRouteMetadata } from '@/lib/site-metadata';

export const metadata = createRouteMetadata({
	title: 'Contact',
	description: 'Contact the TEDx Farook College team for inquiries, collaborations, and more.',
	path: '/contact',
});

export default function ContactLayout({ children }) {
	return children;
}
