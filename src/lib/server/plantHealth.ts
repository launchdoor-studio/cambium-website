import matter from 'gray-matter';
import { marked } from 'marked';

export type GuideSource = { name: string; url: string };
export type Guide = {
	slug: string;
	title: string;
	description: string;
	summary: string;
	published: string;
	updated: string;
	readingTime: string;
	related: string[];
	sources: GuideSource[];
	html: string;
};

const files = import.meta.glob('../content/plant-health/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
}) as Record<string, string>;

const guides: Guide[] = Object.entries(files).map(([path, raw]) => {
	const slug = path.split('/').at(-1)?.replace(/\.md$/, '') ?? '';
	const { data, content } = matter(raw);
	const guide: Guide = {
		slug,
		title: String(data.title),
		description: String(data.description),
		summary: String(data.summary),
		published: String(data.published),
		updated: String(data.updated),
		readingTime: `About ${Math.max(1, Math.ceil(content.trim().split(/\s+/).length / 150))} min read`,
		related: Array.isArray(data.related) ? data.related.map(String) : [],
		sources: Array.isArray(data.sources) ? data.sources.map((source) => ({
			name: String(source.name),
			url: String(source.url)
		})) : [],
		html: marked.parse(content, { async: false }) as string
	};
	if (!guide.slug || !guide.title || !guide.sources.length || !/^\d{4}-\d{2}-\d{2}$/.test(guide.updated)) {
		throw new Error(`Invalid plant-health guide: ${path}`);
	}
	return guide;
});

const guideOrder = [
	'yellow-leaves',
	'brown-leaf-tips',
	'drooping-leaves',
	'root-rot',
	'leaf-spots',
	'spider-mites'
];
guides.sort((a, b) => guideOrder.indexOf(a.slug) - guideOrder.indexOf(b.slug));

const guideBySlug = new Map(guides.map((guide) => [guide.slug, guide]));

export function getGuides(): Guide[] {
	return guides;
}

export function getGuide(slug: string): Guide | undefined {
	return guideBySlug.get(slug);
}

export function getRelatedGuides(guide: Guide): Guide[] {
	return guide.related.map((slug) => guideBySlug.get(slug)).filter((item): item is Guide => Boolean(item));
}
