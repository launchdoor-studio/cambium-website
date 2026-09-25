<script lang="ts">
	const SITE_URL = 'https://www.getcambiumapp.com';
	const DEFAULT_IMAGE = `${SITE_URL}/cambium-logo.png`;

	let {
		title,
		description,
		path = '/',
		image = DEFAULT_IMAGE,
		type = 'website',
		jsonLd
	}: {
		title: string;
		description: string;
		path?: string;
		image?: string;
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
	<meta property="og:locale" content="en_US" />

	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	<meta name="twitter:image" content={image} />

	{#each blocks as block}
		{@html `<script type="application/ld+json">${JSON.stringify(block).replace(/</g, '\\u003c')}</script>`}
	{/each}
</svelte:head>
