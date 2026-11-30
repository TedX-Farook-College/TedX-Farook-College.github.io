import { createRouteMetadata } from '@/lib/site-metadata';

export const metadata = createRouteMetadata({
	title: 'Speakers',
	description: 'Meet the speakers and storytellers featured by TEDx Farook College.',
	path: '/speakers',
});

export default function SpeakersLayout({ children }) {
	return children;
}
