import type { RequestHandler } from './$types';
import { getGuides } from '$lib/server/plantHealth';

const SITE_URL = 'https://www.getcambiumapp.com';

// Update these dates only when the corresponding page's visible content changes substantially.
const staticRoutes = [
	{ path: '/', lastmod: '2026-09-27' },
	{ path: '/download', lastmod: '2026-11-09' },
	{ path: '/plant-health', lastmod: '2026-11-13' },
	{ path: '/support', lastmod: '2026-09-25' },
	{ path: '/privacy', lastmod: '2026-09-25' },
	{ path: '/terms', lastmod: '2026-09-25' },
	{ path: '/delete-account', lastmod: '2026-09-25' }
];

export const prerender = true;

export const GET: RequestHandler = () => {
	const routes = [
		...staticRoutes,
		...getGuides().map(({ slug, updated }) => ({ path: `/plant-health/${slug}`, lastmod: updated }))
	];
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routes
	.map((route) => `\t<url>
\t\t<loc>${SITE_URL}${route.path}</loc>
\t\t<lastmod>${route.lastmod}</lastmod>
\t</url>`)
	.join('\n')}
</urlset>
`;

	return new Response(body, {
		headers: { 'content-type': 'application/xml' }
	});
};
