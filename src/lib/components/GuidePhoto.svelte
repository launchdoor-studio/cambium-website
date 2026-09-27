<script lang="ts">
	import { guidePhotos } from '$lib/guidePhotos';

	let { slug, compact = false, priority = false }: { slug: string; compact?: boolean; priority?: boolean } = $props();
	const photo = $derived(guidePhotos[slug]);
</script>

<figure class="guide-photo" class:compact>
	<img
		src={photo.src}
		srcset={photo.srcset}
		sizes={compact ? '(max-width: 620px) 100vw, (max-width: 900px) 50vw, 33vw' : '(max-width: 850px) 100vw, 40vw'}
		width={photo.width}
		height={photo.height}
		alt={photo.alt}
		loading={priority ? 'eager' : 'lazy'}
		fetchpriority={priority ? 'high' : 'auto'}
		decoding="async"
		style:object-position={photo.position}
	/>
	<figcaption>
		{#if !compact}<p>{photo.caption}</p>{/if}
		<span>Photo: <a href={photo.source} target="_blank" rel="noopener noreferrer">{photo.author}</a> · <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer">{photo.license}</a>{#if compact} · Cropped{/if}</span>
		{#if !compact}<small>Photo resized and cropped. Source license applies.</small>{/if}
	</figcaption>
</figure>

<style>
	.guide-photo { margin: 0; min-width: 0; overflow: hidden; border-radius: var(--radius-lg); background: var(--bg-secondary); border: 1px solid var(--border-soft); }
	img { display: block; width: 100%; height: auto; aspect-ratio: 3 / 2; object-fit: cover; background: #e5e7df; }
	figcaption { padding: .85rem 1rem; color: var(--text-secondary); font-size: .73rem; line-height: 1.5; }
	figcaption p { margin: 0 0 .5rem; font-size: .83rem; }
	figcaption a { color: inherit; text-underline-offset: 2px; }
	figcaption small { display: block; margin-top: .35rem; font-size: .68rem; }
	.compact img { aspect-ratio: 8 / 5; }
	.compact figcaption { padding: .55rem .85rem; font-size: .65rem; }
</style>
