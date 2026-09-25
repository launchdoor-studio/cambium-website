<script lang="ts">
	import Button from './Button.svelte';
	import logo from '$lib/assets/cambium-logo.png';

	let open = $state(false);

	function close() {
		open = false;
	}
</script>

<header class="header">
	<div class="container inner">
		<a href="/" class="brand" onclick={close}>
			<img class="mark" src={logo} alt="" width="36" height="36" />
			<span class="name">Cambium</span>
		</a>

		<nav class="nav desktop" aria-label="Primary">
			<a href="/#how-it-works">How it works</a>
			<a href="/#features">Features</a>
			<a href="/#pricing">Pricing</a>
			<a href="/plant-health">Plant health</a>
			<a href="/#trust">Trust</a>
			<a href="/support">Support</a>
		</nav>

		<div class="actions desktop">
			<Button href="/#download" variant="primary" arrowDirection="down">Get the app</Button>
		</div>

		<button
			class="menu-toggle"
			type="button"
			aria-expanded={open}
			aria-controls="mobile-nav"
			onclick={() => (open = !open)}
		>
			<span class="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
			<span class="bars" aria-hidden="true" class:open></span>
		</button>
	</div>

	{#if open}
		<nav id="mobile-nav" class="mobile-nav container" aria-label="Mobile">
			<a href="/#how-it-works" onclick={close}>How it works</a>
			<a href="/#features" onclick={close}>Features</a>
			<a href="/#pricing" onclick={close}>Pricing</a>
			<a href="/plant-health" onclick={close}>Plant health</a>
			<a href="/#trust" onclick={close}>Trust</a>
			<a href="/support" onclick={close}>Support</a>
			<Button href="/#download" variant="primary" arrowDirection="down" onclick={close}>Get the app</Button>
		</nav>
	{/if}
</header>

<style>
	.header {
		position: sticky;
		top: 0;
		z-index: 50;
		height: var(--header-height);
		/* Solid cream - matches logo plate so the mark has no visible box */
		background: var(--bg-primary);
		border-bottom: 1px solid var(--border-hairline);
	}

	.inner {
		height: 100%;
		display: flex;
		align-items: center;
		gap: 1.5rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.6rem;
		text-decoration: none;
		color: var(--text-primary);
		font-weight: 700;
		font-size: 1.125rem;
		letter-spacing: -0.02em;
	}

	.brand:hover {
		text-decoration: none;
	}

	.mark {
		width: 36px;
		height: 36px;
		object-fit: contain;
		display: block;
		/* Cream plate was keyed out; leaf sits on page cream */
		flex-shrink: 0;
	}

	.nav {
		display: flex;
		align-items: center;
		gap: 1.5rem;
		margin-left: auto;
	}

	.nav a {
		color: var(--text-secondary);
		text-decoration: none;
		font-size: 0.9375rem;
		font-weight: 500;
		transition: color var(--duration) var(--ease-out);
	}

	.nav a:hover {
		color: var(--text-primary);
	}

	.actions {
		display: flex;
		align-items: center;
		gap: 0.75rem;
	}

	.menu-toggle {
		margin-left: auto;
		display: none;
		width: 44px;
		height: 44px;
		border: none;
		background: transparent;
		cursor: pointer;
		place-items: center;
		padding: 0;
	}

	.bars,
	.bars::before,
	.bars::after {
		display: block;
		width: 20px;
		height: 2px;
		background: var(--text-primary);
		border-radius: 2px;
		transition:
			transform var(--duration) var(--ease-out),
			opacity var(--duration) var(--ease-out);
	}

	.bars {
		position: relative;
	}

	.bars::before,
	.bars::after {
		content: '';
		position: absolute;
		left: 0;
	}

	.bars::before {
		top: -6px;
	}

	.bars::after {
		top: 6px;
	}

	.bars.open {
		background: transparent;
	}

	.bars.open::before {
		top: 0;
		transform: rotate(45deg);
	}

	.bars.open::after {
		top: 0;
		transform: rotate(-45deg);
	}

	.mobile-nav {
		display: none;
		flex-direction: column;
		gap: 0.25rem;
		padding: 0.75rem 1rem 1.25rem;
		background: var(--bg-primary);
		border-bottom: 1px solid var(--border-hairline);
	}

	.mobile-nav a:not(.btn) {
		display: block;
		padding: 0.75rem 0.25rem;
		color: var(--text-primary);
		text-decoration: none;
		font-weight: 500;
	}

	@media (max-width: 768px) {
		.desktop {
			display: none !important;
		}

		.menu-toggle {
			display: grid;
		}

		.mobile-nav {
			display: flex;
			position: absolute;
			left: 0;
			right: 0;
			top: var(--header-height);
		}

		.header {
			position: sticky;
		}
	}
</style>
