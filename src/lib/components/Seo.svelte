<script lang="ts">
	const SITE_URL = 'https://www.getcambiumapp.com';
	const DEFAULT_IMAGE = `${SITE_URL}/images/social/plant-care.jpg`;

	let {
		title,
		description,
		path = '/',
		image = DEFAULT_IMAGE,
		imageAlt = 'A houseplant being watered in a terracotta pot',
		imageWidth = 1125,
		imageHeight = 750,
		imageType = 'image/jpeg',
		type = 'website',
		jsonLd
	}: {
		title: string;
		description: string;
		path?: string;
		image?: string;
		imageAlt?: string;
		imageWidth?: number;
		imageHeight?: number;
		imageType?: string;
		type?: string;
		jsonLd?: Record<string, unknown> | Record<string, unknown>[];
	} = $props();

	const url = $derived(`${SITE_URL}${path === '/' ? '' : path}`);
	const blocks = $derived(jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : []);
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href={url} />

	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:type" content={type} />
	<meta property="og:url" content={url} />
	<meta property="og:site_name" content="Cambium" />
	<meta property="og:image" content={image} />
	<meta property="og:image:alt" content={imageAlt} />
	<meta property="og:image:width" content={String(imageWidth)} />
	<meta property="og:image:height" content={String(imageHeight)} />
	<meta property="og:image:type" content={imageType} />
	<meta property="og:locale" content="en_US" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />
	<meta name="twitter:image:alt" content={imageAlt} />

	{#each blocks as block}
		{@html `<script type="application/ld+json">${JSON.stringify(block).replace(/</g, '\\u003c')}</script>`}
	{/each}
</svelte:head>
