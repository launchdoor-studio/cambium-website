<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import GuidePhoto from '$lib/components/GuidePhoto.svelte';
	import { guidePhotos } from '$lib/guidePhotos';
	import { APP_STORE_URL, PLAY_STORE_URL } from '$lib/appStore';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	function formatDate(date: string) {
		return new Intl.DateTimeFormat('en', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(new Date(`${date}T12:00:00Z`));
	}

	const siteUrl = 'https://www.getcambiumapp.com';
	const jsonLd = $derived([
		{
			'@context': 'https://schema.org',
			'@type': 'Article',
			headline: data.guide.title,
			image: `${siteUrl}${guidePhotos[data.guide.slug].src}`,
			description: data.guide.description,
			mainEntityOfPage: `${siteUrl}/plant-health/${data.guide.slug}`,
			datePublished: data.guide.published,
			dateModified: data.guide.updated,
			inLanguage: 'en',
			articleSection: 'Houseplant care and health',
			author: { '@type': 'Organization', name: 'Cambium editorial team', url: siteUrl },
			publisher: { '@type': 'Organization', name: 'Cambium', logo: { '@type': 'ImageObject', url: `${siteUrl}/cambium-logo.png` } },
			citation: data.guide.sources.map((source) => source.url)
		},
		{
			'@context': 'https://schema.org',
			'@type': 'BreadcrumbList',
			itemListElement: [
				{ '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
				{ '@type': 'ListItem', position: 2, name: 'Plant health', item: `${siteUrl}/plant-health` },
				{ '@type': 'ListItem', position: 3, name: data.guide.title, item: `${siteUrl}/plant-health/${data.guide.slug}` }
			]
		}
	]);
</script>

<Seo
	title="{data.guide.title} | Cambium"
	description={data.guide.description}
	path="/plant-health/{data.guide.slug}"
	type="article"
	image={`${siteUrl}${guidePhotos[data.guide.slug].src}`}
	imageAlt={guidePhotos[data.guide.slug].alt}
	imageWidth={guidePhotos[data.guide.slug].width}
	imageHeight={guidePhotos[data.guide.slug].height}
	imageType="image/webp"
	{jsonLd}
/>

<article class="guide container">
	<nav class="breadcrumbs" aria-label="Breadcrumb">
		<a href="/">Home</a><span aria-hidden="true">/</span><a href="/plant-health">Plant health</a><span class="last-separator" aria-hidden="true">/</span><span aria-current="page">{data.guide.title}</span>
	</nav>
	<header class="guide-head">
		<div>
			<p class="eyebrow">Houseplant health guide</p>
			<h1>{data.guide.title}</h1>
			<p class="dek">{data.guide.summary}</p>
			<div class="byline">
				<span>By the Cambium editorial team</span>
				<span>Published <time datetime={data.guide.published}>{formatDate(data.guide.published)}</time></span>
				<span>Updated <time datetime={data.guide.updated}>{formatDate(data.guide.updated)}</time></span>
				<span>{data.guide.readingTime}</span>
			</div>
		</div>
		<GuidePhoto slug={data.guide.slug} priority />
	</header>

	<div class="content-grid">
		<div class="main-copy">
			<div class="quick-take"><strong>Start here</strong><p>{data.guide.summary}</p></div>
			<nav class="contents" aria-label="In this guide">
				<h2>In this guide</h2>
				<ul>
					{#each data.guide.headings as heading}
						<li><a href="#{heading.id}">{heading.title}</a></li>
					{/each}
				</ul>
			</nav>
			<div class="article-body">{@html data.guide.html}</div>
			<section class="app-cta" aria-labelledby="app-cta-title">
				<p class="eyebrow">Try it with Cambium</p>
				<h2 id="app-cta-title">Check your own plant.</h2>
				<p>{data.guide.appTip}</p>
				<div class="app-cta-buttons">
					<Button href={APP_STORE_URL} variant="primary" storeIcon="apple">Download on the App Store</Button>
					<Button href={PLAY_STORE_URL} variant="secondary" storeIcon="google-play">Get it on Google Play</Button>
				</div>
				<p class="app-cta-note">Free to try, no account required. A photo can't confirm every cause, so use the app alongside the checks in this guide.</p>
			</section>
			<section class="sources" aria-labelledby="sources-title">
				<h2 id="sources-title">Sources and further reading</h2>
				<p>These guides summarize published horticultural guidance. A local plant clinic can inspect a sample if the cause remains unclear.</p>
				<ul>
					{#each data.guide.sources as source}
						<li><a href={source.url} target="_blank" rel="noopener noreferrer">{source.name}</a></li>
					{/each}
				</ul>
			</section>
		</div>
		<aside class="sidebar" aria-label="Related information">
			<div class="download-box">
				<p class="eyebrow">Take the next look</p>
				<h2>Keep a record of your plant.</h2>
				<p>Identify a plant on iPhone or Android and save it in your Garden. Compare the app's care guidance with the checks in this guide; a photo cannot confirm every cause.</p>
				<a href={APP_STORE_URL}>Download for iPhone <span aria-hidden="true">↗</span></a>
				<a href={PLAY_STORE_URL}>Get it for Android <span aria-hidden="true">↗</span></a>
			</div>
			<div class="related-box">
				<h2>Related guides</h2>
				<ul>
					{#each data.relatedGuides as guide}
						<li><a href="/plant-health/{guide.slug}">{guide.title}</a></li>
					{/each}
				</ul>
			</div>
		</aside>
	</div>
</article>

<style>
	.guide { padding-top: 2.25rem; }
	.breadcrumbs { display: flex; flex-wrap: wrap; gap: .55rem; color: var(--text-secondary); font-size: .81rem; margin-bottom: 2.75rem; }
	.breadcrumbs a { color: var(--accent-primary); }
	.breadcrumbs [aria-current] { max-width: 28ch; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.guide-head { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(20rem, .8fr); gap: 3rem; align-items: center; padding-bottom: 2.5rem; border-bottom: 1px solid var(--border-hairline); }
	.eyebrow { color: var(--accent-primary); font-size: .74rem; font-weight: 800; letter-spacing: .15em; text-transform: uppercase; margin-bottom: .9rem; }
	h1 { max-width: 16ch; font: 600 clamp(2.7rem, 5.2vw, 4.7rem)/1.06 var(--font-serif); letter-spacing: -.035em; }
	.dek { max-width: 39rem; margin-top: 1.2rem; font-size: 1.17rem; line-height: 1.58; color: var(--text-secondary); }
	.byline { display: flex; flex-wrap: wrap; gap: .4rem 1rem; margin-top: 1.65rem; font-size: .78rem; color: var(--text-secondary); }
	.byline span + span::before { content: '•'; margin-right: 1rem; color: var(--accent-gold); }
	.content-grid { display: grid; grid-template-columns: minmax(0, 1fr) 18rem; gap: clamp(2rem, 5vw, 5rem); padding-top: 3rem; }
	.main-copy { min-width: 0; }
	.quick-take { border-left: 4px solid var(--accent-gold); background: var(--bg-secondary); padding: 1.1rem 1.3rem; margin-bottom: 2rem; }
	.quick-take strong { color: var(--accent-primary); font-size: .77rem; letter-spacing: .1em; text-transform: uppercase; }
	.quick-take p { margin-top: .35rem; line-height: 1.6; }
	.contents { max-width: 44rem; margin-bottom: 2rem; padding-bottom: 1.5rem; border-bottom: 1px solid var(--border-hairline); }
	.contents h2 { font: 600 1.3rem var(--font-serif); margin-bottom: .6rem; }
	.contents ul { padding-left: 1.2rem; display: grid; gap: .4rem; }
	.contents a { font-size: .9rem; }
	.article-body { max-width: 44rem; font-size: 1.02rem; line-height: 1.8; }
	.article-body :global(p) { margin-bottom: 1.25rem; }
	.article-body :global(h2) { font: 600 2rem/1.15 var(--font-serif); margin: 2.3rem 0 .9rem; }
	.article-body :global(h3) { font: 600 1.4rem/1.3 var(--font-serif); margin: 1.7rem 0 .7rem; }
	.article-body :global(h2), .article-body :global(h3) { scroll-margin-top: 7rem; }
	.article-body :global(table) { display: block; max-width: 100%; overflow-x: auto; border-collapse: collapse; margin-bottom: 1.5rem; font-size: .9rem; }
	.article-body :global(th), .article-body :global(td) { padding: .75rem; border: 1px solid var(--border-soft); text-align: left; min-width: 7rem; vertical-align: top; }
	.article-body :global(th) { background: var(--accent-soft); }
	.article-body :global(ul), .article-body :global(ol) { padding-left: 1.35rem; margin: 0 0 1.5rem; }
	.article-body :global(li) { margin-bottom: .65rem; }
	.article-body :global(strong) { color: var(--text-primary); }
	.app-cta { max-width: 44rem; margin-top: 2.5rem; padding: 1.6rem 1.7rem; border-radius: var(--radius-md); border: 1px solid var(--border-soft); border-left: 4px solid var(--accent-primary); background: var(--bg-secondary); }
	.app-cta h2 { font: 600 1.9rem/1.15 var(--font-serif); }
	.app-cta p:not(.eyebrow) { margin-top: .7rem; line-height: 1.65; }
	.app-cta-buttons { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.3rem; }
	.app-cta .app-cta-note { margin-top: 1rem; font-size: .82rem; color: var(--text-secondary); }
	.sources { max-width: 44rem; padding-top: 1.8rem; margin-top: 3rem; border-top: 1px solid var(--border-hairline); }
	.sources h2 { font: 600 1.65rem var(--font-serif); margin-bottom: .6rem; }
	.sources p { color: var(--text-secondary); font-size: .9rem; }
	.sources ul { margin-top: .9rem; padding-left: 1.2rem; }
	.sources li { margin: .4rem 0; font-size: .88rem; }
	.sidebar { align-self: start; display: grid; gap: 1.2rem; }
	.download-box, .related-box { padding: 1.4rem; border-radius: var(--radius-md); border: 1px solid var(--border-soft); background: var(--bg-secondary); }
	.download-box h2 { font: 600 1.65rem/1.13 var(--font-serif); }
	.download-box p:not(.eyebrow) { margin: .8rem 0 1.1rem; color: var(--text-secondary); font-size: .86rem; line-height: 1.55; }
	.download-box a { display: flex; justify-content: space-between; gap: .5rem; padding: .66rem 0; font-weight: 720; font-size: .88rem; border-top: 1px solid var(--border-soft); text-decoration: none; }
	.related-box { background: var(--bg-elevated); }
	.related-box h2 { font: 600 1.3rem var(--font-serif); margin-bottom: .7rem; }
	.related-box ul { list-style: none; margin: 0; padding: 0; }
	.related-box li { padding: .6rem 0; border-top: 1px solid var(--border-hairline); }
	.related-box a { font-size: .88rem; text-decoration: none; }
	@media (max-width: 850px) { .guide-head, .content-grid { grid-template-columns: 1fr; } .guide-head :global(.guide-photo) { max-width: 33rem; } .sidebar { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
	@media (max-width: 570px) { .guide { padding-top: 1.25rem; } .breadcrumbs { margin-bottom: 1.7rem; } .breadcrumbs .last-separator, .breadcrumbs [aria-current] { display: none; } .guide-head { gap: 1.5rem; } .byline { display: grid; } .byline span + span::before { display: none; } .sidebar { grid-template-columns: 1fr; } .article-body { font-size: 1rem; } }
</style>
