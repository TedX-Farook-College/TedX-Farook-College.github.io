import { createRouteMetadata } from '@/lib/site-metadata';

export const metadata = createRouteMetadata({
	title: 'Season 3',
	description: 'Photos, speakers, and highlights from TEDx Farook College Season 3.',
	path: '/season-3',
});

export default function SeasonThreeLayout({ children }) {
	return children;
}
