const siteUrl = 'https://tedx.farookcollege.ac.in';
const routes = [
	'/',
	'/about',
	'/book',
	'/contact',
	'/gallery',
	'/season-1',
	'/season-2',
	'/season-3',
	'/speakers',
	'/sponsors',
];

export default function sitemap() {
	return routes.map((route) => ({
		url: `${siteUrl}${route === '/' ? '' : route}`,
		changeFrequency: route.startsWith('/season-') ? 'yearly' : 'monthly',
		priority: route === '/' ? 1 : 0.7,
	}));
}
