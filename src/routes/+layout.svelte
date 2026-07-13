<script lang="ts">
	import '../app.css';
	import Header from '$lib/components/Header.svelte';
	import Footer from '$lib/components/Footer.svelte';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} type="image/svg+xml" />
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
