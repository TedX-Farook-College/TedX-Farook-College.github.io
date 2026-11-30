import { createRouteMetadata } from '@/lib/site-metadata';

export const metadata = createRouteMetadata({
	title: 'Gallery',
	description: 'Explore photos from TEDx Farook College events and past seasons.',
	path: '/gallery',
});

export default function GalleryLayout({ children }) {
	return children;
}
