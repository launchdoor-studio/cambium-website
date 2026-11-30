<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import GuidePhoto from '$lib/components/GuidePhoto.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const siteUrl = 'https://www.getcambiumapp.com';
	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'CollectionPage',
		name: 'Houseplant Care Guides and Stories',
		url: `${siteUrl}/plant-health`,
		inLanguage: 'en',
		mainEntity: {
			'@type': 'ItemList',
			itemListElement: data.guides.map((guide, index) => ({
				'@type': 'ListItem', position: index + 1,
				name: guide.title, url: `${siteUrl}/plant-health/${guide.slug}`
			}))
		}
	});
</script>

<Seo
	title="Houseplant Care Guides and Stories | Cambium"
	description="Explore houseplant care, indoor gardening, propagation, and surprising plant facts alongside practical guides to watering, light, and pests."
	path="/plant-health"
	{jsonLd}
/>

<section class="intro container">
	<p class="eyebrow">Plant health library</p>
	<h1>Grow plants. <em>Enjoy the journey.</em></h1>
	<p class="lede">
		Houseplants are more than problems to solve. Explore their odd little stories, the pleasure of
		growing them indoors, and clear care guides for the moments when a plant needs help.
	</p>
	<p class="principle">Written by the Cambium editorial team with horticultural and university extension sources. We keep plant facts, practical advice, and the limits of photo-based identification clear.</p>
	<nav class="topic-links" aria-label="Houseplant topics">
		<a href="/plant-health/best-houseplants-to-give-as-gifts">5 houseplants to give</a>
		<a href="/plant-health/new-houseplant-first-two-weeks">A new plant's first two weeks</a>
		<a href="/plant-health/how-to-make-a-houseplant-terrarium">Build a terrarium</a>
		<a href="/plant-health/why-prayer-plant-leaves-move-at-night">Why prayer plants move</a>
		<a href="/plant-health/grow-lights-for-houseplants">Grow lights for houseplants</a>
		<a href="/plant-health/how-to-arrange-a-houseplant-shelf">Arrange a plant shelf</a>
		<a href="/plant-health/why-grow-houseplants">Why grow houseplants?</a>
		<a href="/plant-health/indoor-vs-outdoor-gardening">Indoors vs outdoors</a>
		<a href="/plant-health/fun-facts-about-houseplants">Fun plant facts</a>
		<a href="/plant-health/how-to-propagate-pothos-in-water">Propagate pothos in water</a>
		<a href="/plant-health/weekly-houseplant-care-routine">Weekly plant care routine</a>
		<a href="/plant-health/houseplant-not-growing">Plant stopped growing</a>
		<a href="/plant-health/springtails-in-houseplant-soil">Jumping soil bugs</a>
		<a href="/plant-health/sticky-houseplant-leaves">Sticky leaves</a>
		<a href="/plant-health/bumps-on-houseplant-leaves">Bumps on leaves</a>
		<a href="/plant-health/whiteflies-on-houseplants">Tiny white flies</a>
		<a href="/plant-health/monstera-leaves-not-splitting">Monstera without splits</a>
		<a href="/plant-health/orchid-not-blooming">Orchid not blooming</a>
		<a href="/plant-health/houseplant-leaf-drop">Falling leaves</a>
		<a href="/plant-health/houseplant-sunburn">Sunburned leaves</a>
		<a href="/plant-health/thrips-on-houseplants">Silvery leaf damage</a>
		<a href="/plant-health/curling-houseplant-leaves">Curling leaves</a>
		<a href="/plant-health/mushrooms-in-houseplant-soil">Mushrooms in the pot</a>
		<a href="/plant-health/how-often-to-water-houseplants">When to water</a>
		<a href="/plant-health/overwatering-vs-underwatering">Too wet or too dry?</a>
		<a href="/plant-health/fungus-gnats">Tiny flies in the soil</a>
		<a href="/plant-health/when-to-repot-houseplants">When to repot</a>
	</nav>
</section>

<section class="container discover" aria-labelledby="discover-title">
	<p class="eyebrow">A little more to explore</p>
	<h2 id="discover-title">Life with houseplants</h2>
	<div class="discover-grid">
		<a href="/plant-health/why-grow-houseplants"><strong>Why grow them?</strong><span>Make room for a small indoor garden.</span></a>
		<a href="/plant-health/indoor-vs-outdoor-gardening"><strong>What changes indoors?</strong><span>Compare windows, pots, weather, and pests.</span></a>
		<a href="/plant-health/fun-facts-about-houseplants"><strong>What makes them surprising?</strong><span>Meet four curious plant features.</span></a>
	</div>
</section>

<section class="container guide-section" aria-labelledby="all-guides">
	<div class="section-heading">
		<p class="eyebrow">Care, curiosity, and discovery</p>
		<h2 id="all-guides">Explore all the stories and guides</h2>
	</div>
	<div class="guide-grid">
		{#each data.guides as guide}
			<article class="guide-card">
				<GuidePhoto slug={guide.slug} compact />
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

<section class="container editorial" aria-labelledby="editorial-title">
	<p class="eyebrow">Our editorial approach</p>
	<h2 id="editorial-title">Curious stories and care advice, with sources you can follow.</h2>
	<p>The Cambium editorial team writes for people enjoying and caring for houseplants at home. Each story or guide links to published university extension or horticultural guidance. Our problem guides separate observations from possible causes and explain what a photo cannot establish. The articles are not individually reviewed by a horticultural expert.</p>
	<p>Publication and update dates are shown on every guide. We revise advice when the evidence or practical guidance changes; we do not refresh dates just to make a page look new. If you spot an error, <a href="/support">contact Cambium support</a> with the guide URL and the source we should check.</p>
</section>

<style>
	.intro { padding-top: clamp(3rem, 7vw, 6rem); padding-bottom: 3.5rem; }
	.eyebrow { color: var(--accent-primary); font-size: .76rem; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; margin-bottom: 1rem; }
	h1 { max-width: 14ch; font: 600 clamp(3.2rem, 7vw, 6.2rem)/1.02 var(--font-serif); letter-spacing: -.045em; }
	h1 em { color: var(--accent-primary); font-weight: 500; }
	.lede { max-width: 48rem; margin-top: 1.7rem; font-size: clamp(1.15rem, 2vw, 1.4rem); color: var(--text-secondary); line-height: 1.55; }
	.principle { max-width: 46rem; margin-top: 1.3rem; color: var(--text-secondary); font-size: .91rem; }
	.topic-links { display: flex; flex-wrap: wrap; gap: .65rem; margin-top: 1.7rem; }
	.topic-links a { padding: .65rem .9rem; border: 1px solid var(--border-soft); border-radius: var(--radius-md); background: var(--bg-elevated); font-size: .9rem; font-weight: 650; text-decoration: none; }
	.topic-links a:hover { background: var(--accent-soft); }
	.discover { padding-block: 0 2rem; }
	.discover h2 { font: 600 clamp(2rem, 4vw, 2.8rem)/1.1 var(--font-serif); margin-bottom: 1.1rem; }
	.discover-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; }
	.discover-grid a { display: flex; flex-direction: column; gap: .5rem; padding: 1.35rem; border: 1px solid var(--border-soft); border-radius: var(--radius-lg); background: var(--accent-soft); text-decoration: none; }
	.discover-grid a:hover { border-color: var(--accent-primary); }
	.discover-grid strong { color: var(--text-primary); font: 600 1.38rem/1.16 var(--font-serif); }
	.discover-grid span { color: var(--text-secondary); font-size: .91rem; line-height: 1.5; }
	.guide-section { padding-block: 2rem 3rem; }
	.section-heading { margin-bottom: 1.5rem; }
	.section-heading h2 { font: 600 clamp(2.2rem, 4vw, 3.2rem)/1.1 var(--font-serif); }
	.guide-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1.25rem; }
	.guide-card { min-width: 0; overflow: hidden; border: 1px solid var(--border-hairline); border-radius: var(--radius-lg); background: var(--bg-elevated); box-shadow: var(--shadow-sm); }
	.guide-card :global(.guide-photo) { border: 0; border-radius: 0; border-bottom: 1px solid var(--border-soft); }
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
	.editorial { padding-top: 3rem; max-width: 54rem; }
	.editorial h2 { font: 600 2rem/1.2 var(--font-serif); margin-bottom: 1rem; }
	.editorial > p:not(.eyebrow) { color: var(--text-secondary); line-height: 1.65; margin-bottom: 1rem; }
	@media (max-width: 900px) { .guide-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
	@media (max-width: 620px) { .guide-grid, .discover-grid { grid-template-columns: 1fr; } .intro { padding-bottom: 1rem; } .note { padding: 1.5rem; } }
</style>
