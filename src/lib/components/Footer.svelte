<script lang="ts">
	import logo from '$lib/assets/cambium-logo.png';
	import { APP_STORE_URL, PLAY_STORE_URL } from '$lib/appStore';
</script>

<footer class="footer">
	<div class="container inner">
		<div class="brand-block">
			<a href="/" class="brand">
				<img class="mark" src={logo} alt="" width="40" height="40" />
				<span class="name">Cambium</span>
			</a>
			<p class="tagline">
				Identify plants and find clear care guidance in your pocket.
			</p>
		</div>

		<nav class="cols" aria-label="Footer">
			<div>
				<h2>Product</h2>
				<a href="/#how-it-works">How it works</a>
				<a href="/#features">Features</a>
				<a href="/#pricing">Pricing</a>
				<a href="/plant-health">Plant health guides</a>
			</div>
			<div>
				<h2>Company</h2>
				<a href="/support">Support</a>
				<a href="/privacy">Privacy</a>
				<a href="/terms">Terms</a>
				<a href="/delete-account">Data deletion</a>
				<a href="mailto:hello@launchdoor.studio">Contact</a>
			</div>
			<div>
				<h2>Download</h2>
				<a href="/download">Get Cambium</a>
				<a href={APP_STORE_URL}>App Store</a>
				<a href={PLAY_STORE_URL}>Google Play</a>
			</div>
		</nav>
	</div>

	<div class="container bottom">
		<p>
			© {new Date().getFullYear()} Cambium. Built with care for plant people by
			<a class="studio" href="https://launchdoor.studio" rel="noopener" target='_blank'>Launchdoor Studio</a>.
		</p>
		<p class="domain">getcambiumapp.com</p>
	</div>
</footer>

<style>
	.footer {
		margin-top: 4rem;
		padding: 3.5rem 0 2rem;
		background: var(--bg-secondary);
		border-top: 1px solid var(--border-hairline);
	}

	.inner {
		display: grid;
		grid-template-columns: 1.4fr 2fr;
		gap: 3rem;
		padding-bottom: 2.5rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		text-decoration: none;
		color: var(--text-primary);
	}

	.brand:hover {
		text-decoration: none;
	}

	.mark {
		width: 40px;
		height: 40px;
		object-fit: contain;
		display: block;
		flex-shrink: 0;
	}

	.name {
		font-size: 1.25rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		color: var(--text-primary);
	}

	.tagline {
		margin-top: 0.85rem;
		max-width: 28ch;
		color: var(--text-secondary);
		font-size: 0.9375rem;
	}

	.cols {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.5rem;
	}

	.cols h2 {
		font-size: 0.75rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--text-secondary);
		margin-bottom: 0.85rem;
	}

	.cols a {
		display: block;
		color: var(--text-primary);
		text-decoration: none;
		font-size: 0.9375rem;
		padding: 0.3rem 0;
	}

	.cols a:hover {
		color: var(--accent-primary);
	}

	.bottom {
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		gap: 0.75rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--border-hairline);
		color: var(--text-secondary);
		font-size: 0.8125rem;
	}

	.studio {
		color: var(--text-primary);
		font-weight: 600;
		text-decoration: none;
	}

	.studio:hover {
		color: var(--accent-primary);
	}

	.domain {
		font-variant-numeric: tabular-nums;
	}

	@media (max-width: 768px) {
		.inner {
			grid-template-columns: 1fr;
			gap: 2rem;
		}

		.cols {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
