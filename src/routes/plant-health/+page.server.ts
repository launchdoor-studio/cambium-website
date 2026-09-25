import { getGuides } from '$lib/server/plantHealth';

export function load() {
	return { guides: getGuides().map(({ html, ...guide }) => guide) };
}
