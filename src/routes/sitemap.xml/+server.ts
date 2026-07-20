import type { RequestHandler } from './$types';

const SITE_URL = 'https://getcambiumapp.com';

const routes: { path: string; changefreq: string; priority: string }[] = [
	{ path: '/', changefreq: 'weekly', priority: '1.0' },
	{ path: '/support', changefreq: 'monthly', priority: '0.6' },
	{ path: '/privacy', changefreq: 'monthly', priority: '0.4' },
	{ path: '/terms', changefreq: 'monthly', priority: '0.4' },
	{ path: '/delete-account', changefreq: 'monthly', priority: '0.3' }
];

export const prerender = true;

export const GET: RequestHandler = () => {
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
	.map(
		(route) => `	<url>
		<loc>${SITE_URL}${route.path}</loc>
		<changefreq>${route.changefreq}</changefreq>
		<priority>${route.priority}</priority>
	</url>`
	)
	.join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: { 'content-type': 'application/xml' }
	});
};
