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
	headings: { id: string; title: string }[];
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
	const headings: Guide['headings'] = [];
	const usedIds = new Map<string, number>();
	const renderer = new marked.Renderer();
	renderer.heading = function ({ tokens, depth, text }) {
		const title = text.replace(/[*_`]/g, '');
		const base = `section-${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
		const count = (usedIds.get(base) ?? 0) + 1;
		usedIds.set(base, count);
		const id = count === 1 ? base : `${base}-${count}`;
		if (depth === 2) headings.push({ id, title });
		return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
	};
	const html = marked.parse(content, { async: false, renderer }) as string;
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
		headings,
		html
	};
	if (!guide.slug || !guide.title || !guide.sources.length || !/^\d{4}-\d{2}-\d{2}$/.test(guide.updated)) {
		throw new Error(`Invalid plant-health guide: ${path}`);
	}
	return guide;
});

const guideOrder = [
	'springtails-in-houseplant-soil',
	'sticky-houseplant-leaves',
	'bumps-on-houseplant-leaves',
	'whiteflies-on-houseplants',
	'monstera-leaves-not-splitting',
	'orchid-not-blooming',
	'houseplant-leaf-drop',
	'houseplant-sunburn',
	'thrips-on-houseplants',
	'scale-insects-on-houseplants',
	'aphids-on-houseplants',
	'humidity-for-houseplants',
	'curling-houseplant-leaves',
	'mushrooms-in-houseplant-soil',
	'how-often-to-water-houseplants',
	'leggy-houseplants',
	'overwatering-vs-underwatering',
	'fungus-gnats',
	'mealybugs-on-houseplants',
	'powdery-mildew-houseplants',
	'when-to-repot-houseplants',
	'yellow-leaves',
	'brown-leaf-tips',
	'drooping-leaves',
	'root-rot',
	'leaf-spots',
	'spider-mites'
];
const rank = (slug: string) => {
	const index = guideOrder.indexOf(slug);
	return index === -1 ? guideOrder.length : index;
};
guides.sort((a, b) => rank(a.slug) - rank(b.slug) || a.title.localeCompare(b.title));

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
