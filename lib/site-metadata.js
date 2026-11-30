const SITE_URL = 'https://tedx.farookcollege.ac.in';

export function createRouteMetadata({ title, description, path }) {
	const canonical = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
	return {
		title,
		description,
		alternates: { canonical },
		openGraph: { title, description, url: canonical, type: 'website' },
		twitter: { title, description },
	};
}
