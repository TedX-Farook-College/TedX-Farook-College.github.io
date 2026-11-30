import { createRouteMetadata } from '@/lib/site-metadata';

export const metadata = createRouteMetadata({
	title: 'Season 2',
	description: 'Photos, speakers, and highlights from TEDx Farook College Season 2.',
	path: '/season-2',
});

export default function SeasonTwoLayout({ children }) {
	return children;
}
