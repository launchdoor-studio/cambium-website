<script lang="ts">
	import { onMount } from 'svelte';
	import { dev } from '$app/environment';
	import { injectAnalytics } from '@vercel/analytics/sveltekit';
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';

	let { children } = $props();
	const clickEndpoint = 'https://cambium-website-clicks.maskedsyntax.workers.dev/event';
	if (!dev) injectAnalytics({ mode: 'production' });
	const recordClick = (store: string) => {
		if (dev || !navigator.sendBeacon) return;
		navigator.sendBeacon(clickEndpoint, new Blob([JSON.stringify({ kind: 'click', store, page: window.location.pathname })], { type: 'text/plain' }));
	};

	onMount(() => {
		const onStoreClick = (event: MouseEvent) => {
			if (dev) return;
			const target = event.target;
			if (!(target instanceof Element)) return;
			const link = target.closest('a[href]');
			if (!link) return;
			const url = new URL(link.getAttribute('href') ?? '', window.location.href);
			const store = url.hostname === 'apps.apple.com' ? 'App Store' : url.hostname === 'play.google.com' ? 'Google Play' : null;
			if (store) {
				recordClick(store);
			}
		};
		document.addEventListener('click', onStoreClick);
		return () => document.removeEventListener('click', onStoreClick);
	});
</script>

<svelte:head>
	<link rel="icon" href="/favicon.ico" sizes="any" />
	<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
	<link rel="icon" href="/favicon-192.png" type="image/png" sizes="192x192" />
	<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
	<meta name="theme-color" content="#FEFDFB" />
	<meta name="color-scheme" content="light only" />
</svelte:head>

<a class="skip" href="#main">Skip to content</a>
<Header />
<main id="main">
	{@render children()}
</main>
<Footer />

<style>
	.skip {
		position: absolute;
		left: 1rem;
		top: -100px;
		z-index: 100;
		padding: 0.6rem 1rem;
		background: var(--accent-primary);
		color: var(--accent-on-primary);
		border-radius: var(--radius-md);
		font-weight: 600;
		text-decoration: none;
	}

	.skip:focus {
		top: 1rem;
	}

	main {
		min-height: calc(100dvh - var(--header-height));
	}
</style>
