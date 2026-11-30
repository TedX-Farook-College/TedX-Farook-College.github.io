import { createRouteMetadata } from '@/lib/site-metadata';

export const metadata = createRouteMetadata({
	title: 'About',
	description: 'Learn about TED, TEDx, and the independently organized TEDx Farook College event.',
	path: '/about',
});

export default function AboutLayout({ children }) {
	return children;
}
