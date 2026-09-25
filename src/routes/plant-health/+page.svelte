<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import GuideIllustration from '$lib/components/GuideIllustration.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
</script>

<Seo
	title="Plant Health Guides for Houseplants | Cambium"
	description="Clear, source-backed guides to yellow leaves, brown tips, drooping, root rot, leaf spots, and spider mites. Learn what to check before you act."
	path="/plant-health"
/>

<section class="intro container">
	<p class="eyebrow">Plant health library</p>
	<h1>Better questions for a <em>healthier plant.</em></h1>
	<p class="lede">
		A leaf can tell you something is wrong. It rarely tells you exactly why. These guides help you
		check the pot, roots, light, and recent care before choosing a next step.
	</p>
	<p class="principle">Written by the Cambium editorial team using university extension and horticultural guidance. These guides support observation; they do not replace a hands-on diagnosis.</p>
</section>

<section class="container guide-section" aria-labelledby="all-guides">
	<div class="section-heading">
		<p class="eyebrow">Start with what you see</p>
		<h2 id="all-guides">Explore the guides</h2>
	</div>
	<div class="guide-grid">
		{#each data.guides as guide}
			<article class="guide-card">
				<GuideIllustration symptom={guide.slug} />
				<div class="card-copy">
					<p class="reading-time">{guide.readingTime}</p>
					<h3><a href="/plant-health/{guide.slug}">{guide.title}</a></h3>
					<p>{guide.summary}</p>
					<a class="read-link" href="/plant-health/{guide.slug}" aria-label="Read {guide.title}">Read guide <span aria-hidden="true">→</span></a>
				</div>
			</article>
		{/each}
	</div>
</section>

<section class="container note">
	<h2>Observe first. Change one thing at a time.</h2>
	<p>Check moisture below the surface, drainage, leaf undersides, and recent changes. If a plant declines quickly or several plants are affected, a local extension plant clinic can examine samples that a photo cannot.</p>
</section>

<style>
	.intro { padding-top: clamp(3rem, 7vw, 6rem); padding-bottom: 3.5rem; }
	.eyebrow { color: var(--accent-primary); font-size: .76rem; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; margin-bottom: 1rem; }
	h1 { max-width: 14ch; font: 600 clamp(3.2rem, 7vw, 6.2rem)/1.02 var(--font-serif); letter-spacing: -.045em; }
	h1 em { color: var(--accent-primary); font-weight: 500; }
	.lede { max-width: 48rem; margin-top: 1.7rem; font-size: clamp(1.15rem, 2vw, 1.4rem); color: var(--text-secondary); line-height: 1.55; }
	.principle { max-width: 46rem; margin-top: 1.3rem; color: var(--text-secondary); font-size: .91rem; }
	.guide-section { padding-block: 2rem 3rem; }
	.section-heading { margin-bottom: 1.5rem; }
	.section-heading h2 { font: 600 clamp(2.2rem, 4vw, 3.2rem)/1.1 var(--font-serif); }
	.guide-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; }
	.guide-card { min-width: 0; overflow: hidden; border: 1px solid var(--border-hairline); border-radius: var(--radius-lg); background: var(--bg-elevated); box-shadow: var(--shadow-sm); }
	.guide-card :global(.illustration) { border: 0; border-radius: 0; border-bottom: 1px solid var(--border-soft); }
	.card-copy { padding: 1.35rem; }
	.reading-time { color: var(--accent-primary); font-size: .77rem; font-weight: 750; letter-spacing: .05em; text-transform: uppercase; margin-bottom: .65rem; }
	h3 { font: 600 1.47rem/1.18 var(--font-serif); margin-bottom: .75rem; }
	h3 a { color: var(--text-primary); text-decoration: none; }
	h3 a:hover { color: var(--accent-primary); text-decoration: underline; }
	.card-copy > p:not(.reading-time) { color: var(--text-secondary); font-size: .92rem; line-height: 1.55; }
	.read-link { display: inline-flex; gap: .5rem; margin-top: 1.2rem; font-weight: 750; text-decoration: none; }
	.note { margin-top: 2rem; padding: 2rem; border-radius: var(--radius-lg); background: var(--accent-soft); }
	.note h2 { font: 600 1.8rem var(--font-serif); margin-bottom: .65rem; }
	.note p { max-width: 55rem; color: var(--text-secondary); }
	@media (max-width: 900px) { .guide-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
	@media (max-width: 620px) { .guide-grid { grid-template-columns: 1fr; } .intro { padding-bottom: 1rem; } .note { padding: 1.5rem; } }
</style>
