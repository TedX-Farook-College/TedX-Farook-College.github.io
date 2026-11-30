import { createRouteMetadata } from '@/lib/site-metadata';

export const metadata = createRouteMetadata({
	title: 'Season 1',
	description: 'Photos, speakers, and highlights from TEDx Farook College Season 1.',
	path: '/season-1',
});

export default function SeasonOneLayout({ children }) {
	return children;
}
