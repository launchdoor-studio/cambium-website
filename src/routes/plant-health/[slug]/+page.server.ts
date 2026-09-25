import { error } from '@sveltejs/kit';
import { getGuide, getGuides, getRelatedGuides } from '$lib/server/plantHealth';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = () => getGuides().map(({ slug }) => ({ slug }));

export const load: PageServerLoad = ({ params }) => {
	const guide = getGuide(params.slug);
	if (!guide) error(404, 'Guide not found');
	return {
		guide,
		relatedGuides: getRelatedGuides(guide).map(({ html, ...related }) => related)
	};
};
