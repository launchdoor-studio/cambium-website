<script lang="ts">
	const updated = 'Draft, pending legal review before shipping';
</script>

<svelte:head>
	<title>Privacy | Cambium</title>
	<meta
		name="description"
		content="How Cambium handles plant photos, garden data, and usage. We don’t train on your photos or sell data to advertisers."
	/>
</svelte:head>

<article class="privacy">
	<div class="container prose">
		<p class="eyebrow">Legal</p>
		<h1>Privacy Policy</h1>
		<p class="meta">Last updated: {updated}</p>

		<section>
			<h2>What we collect</h2>
			<ul>
				<li>
					<strong>Identification photos:</strong> when identification can run on-device, your photo
					never leaves your device. When cloud identification or a full diagnosis is needed, the
					photo is sent to the Cambium relay, never directly to Anthropic, and never for model
					training.
				</li>
				<li>
					<strong>Garden data:</strong> plant names, care profiles, scan history, and recovery
					timelines are stored on your device (and, if you enable iCloud sync, in your own private
					iCloud account; Cambium never has access to it).
				</li>
				<li>
					<strong>Usage counters:</strong> a device identifier and monthly scan/diagnosis counts,
					used only to enforce free-tier limits.
				</li>
			</ul>
		</section>

		<section>
			<h2>What we don’t collect</h2>
			<ul>
				<li>We do not use your photos to train models.</li>
				<li>We do not sell or share your data with advertisers. Cambium has no ad SDKs.</li>
				<li>We do not require an account to try the app.</li>
			</ul>
		</section>

		<section>
			<h2>Retention</h2>
			<p>
				Photos sent to the relay for cloud identification or diagnosis are processed and not
				retained longer than needed to serve that request.
			</p>
		</section>

		<section>
			<h2>Your controls</h2>
			<ul>
				<li>Export your data anytime from Profile → Export data.</li>
				<li>
					Cancel your subscription anytime from Profile → Subscription → Manage subscription.
				</li>
			</ul>
		</section>

		<section>
			<h2>Contact</h2>
			<p>
				Questions about privacy:
				<a href="mailto:hello@getcambiumapp.com">hello@getcambiumapp.com</a>
			</p>
		</section>

		<p class="back">
			<a href="/">← Back to Cambium</a>
		</p>
	</div>
</article>

<style>
	.privacy {
		padding: 3.5rem 0 5rem;
	}

	.eyebrow {
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--accent-primary);
		margin-bottom: 0.75rem;
	}

	.prose {
		max-width: 42rem;
	}

	h1 {
		font-size: clamp(2rem, 4vw, 2.75rem);
		color: var(--text-primary);
	}

	.meta {
		margin-top: 0.75rem;
		margin-bottom: 2.5rem;
		color: var(--text-secondary);
		font-size: 0.9375rem;
	}

	section {
		margin-bottom: 2rem;
	}

	h2 {
		font-size: 1.2rem;
		margin-bottom: 0.75rem;
		color: var(--text-primary);
	}

	p,
	li {
		color: var(--text-secondary);
		font-size: 1.02rem;
		line-height: 1.65;
	}

	ul {
		margin: 0;
		padding-left: 1.2rem;
		display: grid;
		gap: 0.65rem;
	}

	li strong {
		color: var(--text-primary);
	}

	.back {
		margin-top: 3rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--border-hairline);
	}

	.back a {
		font-weight: 600;
		text-decoration: none;
		color: var(--accent-primary);
	}

	.back a:hover {
		text-decoration: underline;
	}
</style>
