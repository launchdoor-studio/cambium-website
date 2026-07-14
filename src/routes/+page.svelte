<script lang="ts">
	import Button from '$lib/components/Button.svelte';
	import HealthRing from '$lib/components/HealthRing.svelte';
	import PhoneFrame from '$lib/components/PhoneFrame.svelte';
	import ScanResultPreview from '$lib/components/ScanResultPreview.svelte';

	const loopSteps = [
		{
			n: '01',
			title: 'Diagnose',
			body: 'Point your camera at a plant. Get a species ID, a 0-100 health score, and plain-language cause if something’s off.'
		},
		{
			n: '02',
			title: 'Treat',
			body: 'A specific, dated treatment plan: what to do, how often, and when to expect improvement. Not a wall of text.'
		},
		{
			n: '03',
			title: 'Re-check',
			body: 'A scheduled follow-up nudges you to rescan the same plant so you can see if care is working.'
		},
		{
			n: '04',
			title: 'Confirm',
			body: 'Health trends, before/after photos, and a closed loop. Did the treatment actually work? Now you’ll know.'
		}
	];

	const features = [
		{
			icon: 'camera',
			title: 'Species + health in one scan',
			body: 'Not just a name. Every scan returns a health score and care summary, so you know how the plant is really doing.'
		},
		{
			icon: 'plan',
			title: 'Treatment plans that stick',
			body: 'Numbered steps with timing, not a paragraph of guesswork. Isolate, mist, repot: whatever the plant needs, clearly.'
		},
		{
			icon: 'loop',
			title: 'Recovery Loop',
			body: 'The feature that doesn’t exist in PictureThis clones: track an issue over time and confirm the outcome.'
		},
		{
			icon: 'garden',
			title: 'Your garden, remembered',
			body: 'Save plants with nicknames, spaces, and care profiles. Watering reminders that live on your device.'
		},
		{
			icon: 'shield',
			title: 'Toxicity warnings, always free',
			body: 'Pet and human toxicity flags are never paywalled. Safety isn’t a premium upsell.'
		},
		{
			icon: 'privacy',
			title: 'Privacy as a feature',
			body: 'We don’t harvest your plant photos to train models you don’t benefit from. Photos leave the device only when needed for a result.'
		}
	];

	const freePerks = [
		'3 scans per month',
		'1 diagnosis per month',
		'Up to 3 plants in Garden',
		'Toxicity warnings (always)',
		'Watering reminders'
	];

	const paidPerks = [
		'Unlimited scans & diagnoses',
		'Unlimited saved plants',
		'Full Recovery Loop tracking',
		'Fertilizing, repotting & seasonal care',
		'7-day free trial, cancel anytime'
	];
</script>

<svelte:head>
	<title>Cambium: Plant health that closes the loop</title>
	<meta
		name="description"
		content="Identify plants, score their health, get a real treatment plan, and follow up to confirm it worked. No weekly billing. Free to try."
	/>
	<meta property="og:title" content="Cambium: Plant health that closes the loop" />
	<meta
		property="og:description"
		content="Diagnose → Treat → Re-check → Confirm. The plant app that tells you if treatment worked."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://getcambiumapp.com" />
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

<!-- Hero -->
<section class="hero">
	<div class="container hero-grid">
		<div class="hero-copy">
			<p class="eyebrow">Plant identification &amp; health</p>
			<h1>
				Know what’s wrong.<br />
				<span class="soft">Know if it got better.</span>
			</h1>
			<p class="lede">
				Cambium is the plant app that doesn’t stop at a diagnosis. Point, scan, treat, then
				<span class="em">re-check</span> so you can see whether care actually worked.
			</p>
			<div class="hero-cta">
				<Button href="/#download" variant="primary">Download on the App Store</Button>
				<Button href="#how-it-works" variant="secondary">See how it works</Button>
			</div>
			<ul class="trust-pills" aria-label="Product promises">
				<li>Free to try, no account required</li>
				<li>No weekly billing, ever</li>
				<li>Cancel in two taps</li>
			</ul>
		</div>

		<div class="hero-visual">
			<div class="glow" aria-hidden="true"></div>
			<PhoneFrame>
				<ScanResultPreview />
			</PhoneFrame>
		</div>
	</div>
</section>

<!-- Loop -->
<section id="how-it-works" class="section loop">
	<div class="container">
		<div class="loop-composition">
			<header class="section-head loop-head">
				<p class="eyebrow">The core loop</p>
				<h2>Care that proves whether it worked.</h2>
				<p class="section-lede">
					Cambium turns a scan into a treatment cycle: diagnose the problem, follow a clear plan,
					then re-check the same plant to confirm recovery.
				</p>
				<div class="loop-proof" aria-label="Recovery loop summary">
					<span>Diagnose</span>
					<span>Treat</span>
					<span>Re-check</span>
					<span>Confirm</span>
				</div>
			</header>

			<ol class="loop-grid">
				{#each loopSteps as step, i}
					<li class="loop-card" style="--i: {i}">
						<span class="step-n">{step.n}</span>
						<div>
							<h3>{step.title}</h3>
							<p>{step.body}</p>
						</div>
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>

<!-- Features -->
<section id="features" class="section features">
	<div class="container">
		<header class="section-head">
			<p class="eyebrow">Built for plant people</p>
			<h2>Calm, useful, and honest</h2>
			<p class="section-lede">
				Earthy palette. Clear answers. No neon-green SaaS energy, no surprise charges, no
				clinical vibes. More like a well-designed plant shop in your pocket.
			</p>
		</header>

		<div class="feature-grid">
			{#each features as feature}
				<article class="feature-card">
					<div class="icon" data-icon={feature.icon} aria-hidden="true">
						{#if feature.icon === 'camera'}
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
								><path d="M4 8h3l1.5-2h7L17 8h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1Z" /><circle
									cx="12"
									cy="13"
									r="3.25"
								/></svg
							>
						{:else if feature.icon === 'plan'}
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
								><path d="M8 6h12M8 12h12M8 18h8" /><path d="M4 6h.01M4 12h.01M4 18h.01" stroke-linecap="round" /></svg
							>
						{:else if feature.icon === 'loop'}
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
								><path d="M4 12a8 8 0 0 1 13.5-5.8L20 4v6h-6" /><path d="M20 12a8 8 0 0 1-13.5 5.8L4 20v-6h6" /></svg
							>
						{:else if feature.icon === 'garden'}
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
								><path d="M12 21c-4-3-7-6.2-7-10a7 7 0 1 1 14 0c0 3.8-3 7-7 10Z" /><circle cx="12" cy="11" r="2.25" /></svg
							>
						{:else if feature.icon === 'shield'}
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
								><path d="M12 3 5 6v5c0 5 3.2 8.4 7 10 3.8-1.6 7-5 7-10V6l-7-3Z" /><path
									d="m9 12 2 2 4-4"
									stroke-linecap="round"
									stroke-linejoin="round"
								/></svg
							>
						{:else}
							<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
								><rect x="4" y="11" width="16" height="10" rx="2" /><path d="M8 11V8a4 4 0 1 1 8 0v3" /></svg
							>
						{/if}
					</div>
					<h3>{feature.title}</h3>
					<p>{feature.body}</p>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- Health score story -->
<section class="section health-story">
	<div class="container health-grid">
		<div>
			<p class="eyebrow">Health, not hype</p>
			<h2>A score you can read at a glance</h2>
			<p class="section-lede left">
				Health is 0-100, banded in a plant person’s palette: moss for thriving, warm amber for
				stable, terracotta when something needs care. Deliberately not traffic-light red/green.
			</p>
			<ul class="bands">
				<li>
					<span class="dot thriving"></span>
					<strong>80-100 Thriving</strong>
					<span>Deep moss green</span>
				</li>
				<li>
					<span class="dot stable"></span>
					<strong>50-79 Stable</strong>
					<span>Warm amber</span>
				</li>
				<li>
					<span class="dot struggling"></span>
					<strong>0-49 Needs care</strong>
					<span>Terracotta</span>
				</li>
			</ul>
		</div>
		<div class="rings" aria-hidden="true">
			<div class="ring-card">
				<HealthRing score={92} size={110} />
				<span>Thriving</span>
			</div>
			<div class="ring-card">
				<HealthRing score={64} size={110} />
				<span>Stable</span>
			</div>
			<div class="ring-card">
				<HealthRing score={38} size={110} />
				<span>Needs care</span>
			</div>
		</div>
	</div>
</section>

<!-- Pricing -->
<section id="pricing" class="section pricing">
	<div class="container">
		<header class="section-head">
			<p class="eyebrow">Honest pricing</p>
			<h2>A free tier that’s actually usable</h2>
			<p class="section-lede">
				No ads. No weekly plan that quietly becomes $300/year. Cancellation lives in Profile: two taps, not a scavenger hunt.
			</p>
		</header>

		<div class="price-grid">
			<article class="price-card">
				<h3>Free</h3>
				<p class="price"><span class="amount">$0</span></p>
				<p class="price-note">Real free tier. Try a scan in under 30 seconds</p>
				<ul>
					{#each freePerks as perk}
						<li>{perk}</li>
					{/each}
				</ul>
				<Button href="/#download" variant="secondary" class="full">Start free</Button>
			</article>

			<article class="price-card featured">
				<span class="ribbon">Most popular</span>
				<h3>Annual</h3>
				<p class="price">
					<span class="amount">$24.99</span>
					<span class="per">/ year</span>
				</p>
				<p class="price-note">7-day free trial · cancel anytime</p>
				<ul>
					{#each paidPerks as perk}
						<li>{perk}</li>
					{/each}
				</ul>
				<Button href="/#download" variant="primary" class="full">Start free trial</Button>
			</article>

			<article class="price-card founders">
				<span class="ribbon soft">Limited time</span>
				<h3>Founder’s Lifetime</h3>
				<p class="price">
					<span class="amount">$49.99</span>
					<span class="per"> once</span>
				</p>
				<p class="price-note">Every future feature, forever, no renewal</p>
				<ul>
					<li>Everything in Annual</li>
					<li>Pay once, keep forever</li>
					<li>Early supporter pricing</li>
					<li>Real scarcity window, not fake urgency</li>
				</ul>
				<Button href="/#download" variant="secondary" class="full">Claim founder’s deal</Button>
			</article>
		</div>

		<p class="pricing-footnote">
			<strong>No weekly billing, ever.</strong> That was the loudest complaint in the category. We simply refuse to do it.
		</p>
	</div>
</section>

<!-- Trust -->
<section id="trust" class="section trust">
	<div class="container trust-panel">
		<div class="trust-copy">
			<p class="eyebrow">Trust</p>
			<h2>No dark patterns. No fine print games.</h2>
			<p class="section-lede left">
				Competitive research was loud: surprise charges, buried cancel buttons, identification
				locked behind a wall. Cambium’s free tier is real, cancellation is one place in the app,
				and we don’t train on your plant photos.
			</p>
		</div>
		<ul class="trust-list">
			<li>
				<span class="trust-code">01</span>
				<div>
					<strong>No unprompted paywalls</strong>
					<span>Paywalls appear only when you hit a limit or open a locked feature, never on first launch.</span>
				</div>
			</li>
			<li>
				<span class="trust-code">02</span>
				<div>
					<strong>Cancel in two taps</strong>
					<span>Profile → Subscription → Manage. Direct deep link to system subscriptions.</span>
				</div>
			</li>
			<li>
				<span class="trust-code">03</span>
				<div>
					<strong>Photos stay yours</strong>
					<span>On-device path keeps common IDs local. Cloud scans go only to our relay, not for model training.</span>
				</div>
			</li>
			<li>
				<span class="trust-code">04</span>
				<div>
					<strong>No ads, free or paid</strong>
					<span>Caps drive upgrades, not interstitial banners between you and your plants.</span>
				</div>
			</li>
		</ul>
	</div>
</section>

<!-- Download CTA -->
<section id="download" class="section download">
	<div class="container download-card">
		<div>
			<p class="eyebrow light">Available on iOS</p>
			<h2>Scan your first plant today</h2>
			<p>
				No account required to try. Identify a plant, see its health score, and keep the ones you
				care about in your garden.
			</p>
		</div>
		<div class="download-actions">
			<!-- Replace href with App Store URL when live -->
			<a
				class="store-link"
				href="https://apps.apple.com/app/cambium"
				aria-label="Download Cambium on the App Store"
			>
				<span class="device-icon" aria-hidden="true"></span>
				<span>
					<span class="store-kicker">iPhone app</span>
					<span class="store-label">Open App Store</span>
				</span>
			</a>
			<div class="download-meta" aria-label="Download notes">
				<span>Free to try</span>
				<span>No account required</span>
			</div>
		</div>
	</div>
</section>

<style>
	.hero {
		padding: 3.5rem 0 4rem;
		overflow: hidden;
	}

	.hero-grid {
		display: grid;
		grid-template-columns: 1.1fr 0.9fr;
		gap: 3rem;
		align-items: center;
	}

	.eyebrow {
		font-size: 0.8125rem;
		font-weight: 600;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--accent-primary);
		margin-bottom: 0.85rem;
	}

	.eyebrow.light {
		color: color-mix(in srgb, var(--accent-on-primary) 75%, transparent);
	}

	.hero h1 {
		font-size: clamp(2.4rem, 5vw, 3.5rem);
		font-weight: 700;
		letter-spacing: -0.035em;
		color: var(--text-primary);
	}

	.hero h1 .soft {
		color: var(--accent-primary);
	}

	.lede {
		margin-top: 1.25rem;
		font-size: 1.125rem;
		color: var(--text-secondary);
		max-width: 38ch;
	}

	.lede .em {
		color: var(--text-primary);
		font-weight: 600;
	}

	.hero-cta {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
		margin-top: 1.75rem;
	}

	.trust-pills {
		display: flex;
		flex-wrap: wrap;
		gap: 0.55rem;
		list-style: none;
		padding: 0;
		margin: 1.65rem 0 0;
	}

	.trust-pills li {
		font-size: 0.8125rem;
		font-weight: 550;
		color: var(--text-secondary);
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.4rem 0.75rem 0.4rem 0.55rem;
		background: var(--bg-elevated);
		border: 1px solid var(--border-soft);
		border-radius: var(--radius-pill);
		box-shadow: var(--shadow-xs);
	}

	.trust-pills li::before {
		content: '';
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background: var(--accent-primary);
		box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-primary) 14%, transparent);
		flex-shrink: 0;
	}

	.hero-visual {
		position: relative;
		display: grid;
		place-items: center;
	}

	.glow {
		position: absolute;
		inset: 10% 15%;
		background: radial-gradient(circle, var(--accent-soft), transparent 70%);
		filter: blur(20px);
		z-index: 0;
		pointer-events: none;
	}

	.hero-visual :global(.phone) {
		position: relative;
		z-index: 1;
	}

	.section {
		padding: 5rem 0;
	}

	.section-head {
		max-width: 40rem;
		margin-bottom: 2.75rem;
	}

	.section-head h2,
	.health-story h2,
	.trust h2,
	.download h2 {
		font-size: clamp(1.85rem, 3.5vw, 2.5rem);
		color: var(--text-primary);
	}

	.section-lede {
		margin-top: 0.85rem;
		color: var(--text-secondary);
		font-size: 1.0625rem;
	}

	.section-lede.left {
		max-width: 42ch;
	}

	.loop {
		background:
			linear-gradient(180deg, color-mix(in srgb, white 44%, transparent), transparent 42%),
			var(--bg-secondary);
		border-block: 1px solid var(--border-hairline);
	}

	.loop-composition {
		display: grid;
		grid-template-columns: minmax(18rem, 0.86fr) minmax(0, 1.14fr);
		gap: clamp(2rem, 5vw, 4.5rem);
		align-items: start;
	}

	.loop-head {
		position: sticky;
		top: calc(var(--header-height) + 2rem);
		margin-bottom: 0;
	}

	.loop-head h2 {
		max-width: 10ch;
	}

	.loop-head .section-lede {
		max-width: 34ch;
	}

	.loop-proof {
		position: relative;
		display: grid;
		gap: 0;
		margin-top: 2rem;
		padding: 0.35rem;
		border: 1px solid color-mix(in srgb, var(--accent-primary) 14%, var(--border-hairline));
		border-radius: 10px;
		background: color-mix(in srgb, white 58%, var(--bg-primary));
		box-shadow:
			var(--shadow-xs),
			inset 0 1px 0 color-mix(in srgb, white 72%, transparent);
	}

	.loop-proof span {
		position: relative;
		display: flex;
		align-items: center;
		justify-content: space-between;
		min-height: 2.55rem;
		padding: 0 0.8rem;
		color: var(--text-primary);
		font-size: 0.86rem;
		font-weight: 700;
		border-radius: 7px;
	}

	.loop-proof span + span {
		border-top: 1px solid color-mix(in srgb, var(--accent-primary) 9%, var(--border-hairline));
	}

	.loop-proof span::after {
		content: '';
		width: 0.44rem;
		height: 0.44rem;
		border-top: 2px solid var(--accent-primary);
		border-right: 2px solid var(--accent-primary);
		transform: rotate(45deg);
		opacity: 0.58;
	}

	.loop-proof span:last-child {
		color: var(--accent-primary);
		background: color-mix(in srgb, var(--accent-soft) 62%, white);
	}

	.loop-proof span:last-child::after {
		width: 0.48rem;
		height: 0.48rem;
		border: 2px solid var(--accent-primary);
		border-radius: 50%;
		transform: none;
		background: var(--accent-primary);
		box-shadow: inset 0 0 0 2px color-mix(in srgb, var(--accent-soft) 80%, white);
		opacity: 1;
	}

	.loop-grid {
		position: relative;
		list-style: none;
		padding: 0.35rem 0 0.35rem 2rem;
		margin: 0;
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.95rem;
	}

	.loop-grid::before {
		content: '';
		position: absolute;
		left: 0.64rem;
		top: 1rem;
		bottom: 1rem;
		width: 1px;
		background: linear-gradient(
			180deg,
			color-mix(in srgb, var(--accent-primary) 5%, transparent),
			color-mix(in srgb, var(--accent-primary) 30%, transparent) 18%,
			color-mix(in srgb, var(--accent-gold) 45%, transparent) 78%,
			color-mix(in srgb, var(--accent-primary) 5%, transparent)
		);
	}

	.loop-card {
		position: relative;
		display: grid;
		grid-template-columns: auto minmax(0, 1fr);
		gap: 1.1rem;
		align-items: start;
		min-height: 8.75rem;
		padding: 1.2rem 1.25rem;
		background:
			linear-gradient(180deg, color-mix(in srgb, white 72%, transparent), transparent 60%),
			color-mix(in srgb, var(--bg-elevated) 86%, var(--bg-secondary));
		border: 1px solid color-mix(in srgb, var(--accent-primary) 12%, var(--border-hairline));
		border-radius: 10px;
		box-shadow:
			0 1px 2px color-mix(in srgb, #3a3428 4%, transparent),
			0 10px 24px color-mix(in srgb, #3a3428 5%, transparent);
		overflow: hidden;
		transition:
			box-shadow var(--duration) var(--ease-out),
			border-color var(--duration) var(--ease-out);
	}

	.loop-card::before {
		content: '';
		position: absolute;
		inset: 0 auto 0 0;
		width: 4px;
		background: linear-gradient(180deg, var(--accent-primary), var(--accent-gold));
		opacity: 0.72;
	}

	.loop-card::after {
		content: '';
		position: absolute;
		left: -1.78rem;
		top: 1.75rem;
		width: 0.78rem;
		height: 0.78rem;
		border-radius: 50%;
		background: var(--accent-primary);
		box-shadow:
			0 0 0 5px var(--bg-secondary),
			0 0 0 6px color-mix(in srgb, var(--accent-primary) 20%, transparent);
	}

	.loop-card:hover {
		border-color: color-mix(in srgb, var(--accent-primary) 23%, var(--border-hairline));
		box-shadow:
			0 2px 5px color-mix(in srgb, #3a3428 5%, transparent),
			0 16px 34px color-mix(in srgb, #3a3428 8%, transparent);
	}

	.step-n {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 3.15rem;
		height: 3.15rem;
		border-radius: 9px;
		font-size: 0.78rem;
		font-weight: 800;
		letter-spacing: 0.03em;
		color: color-mix(in srgb, var(--accent-primary) 82%, var(--text-primary));
		font-variant-numeric: tabular-nums;
		background:
			linear-gradient(180deg, color-mix(in srgb, var(--accent-soft) 54%, white), white);
		border: 1px solid color-mix(in srgb, var(--accent-primary) 14%, transparent);
		box-shadow: inset 0 1px 0 color-mix(in srgb, white 80%, transparent);
	}

	.loop-card h3 {
		font-size: 1.22rem;
		color: var(--text-primary);
		letter-spacing: -0.012em;
		margin-bottom: 0.38rem;
	}

	.loop-card p {
		max-width: 44rem;
		font-size: 0.96rem;
		color: var(--text-secondary);
		line-height: 1.6;
	}

	.feature-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1.15rem;
	}

	.feature-card {
		position: relative;
		padding: 1.5rem 1.45rem 1.55rem;
		background:
			linear-gradient(180deg, color-mix(in srgb, white 70%, transparent), transparent 38%),
			var(--bg-elevated);
		border: 1px solid color-mix(in srgb, var(--accent-primary) 13%, var(--border-hairline));
		border-radius: 8px;
		box-shadow: var(--shadow-xs);
		overflow: hidden;
		transition:
			box-shadow var(--duration) var(--ease-out),
			border-color var(--duration) var(--ease-out);
	}

	.feature-card::after {
		content: '';
		position: absolute;
		inset: 0 0 auto;
		height: 4px;
		background: linear-gradient(90deg, var(--accent-primary), var(--accent-gold));
		pointer-events: none;
		opacity: 0.78;
	}

	.feature-card:hover {
		box-shadow: var(--shadow-sm);
		border-color: color-mix(in srgb, var(--accent-primary) 20%, var(--border-hairline));
	}

	.icon {
		position: relative;
		z-index: 1;
		width: 2.8rem;
		height: 2.8rem;
		display: grid;
		place-items: center;
		border-radius: 8px;
		background: color-mix(in srgb, var(--accent-soft) 74%, white);
		color: var(--accent-primary);
		margin-bottom: 1.15rem;
		box-shadow:
			var(--shadow-xs),
			inset 0 1px 0 color-mix(in srgb, white 65%, transparent);
		border: 1px solid color-mix(in srgb, var(--accent-primary) 10%, transparent);
	}

	.icon svg {
		width: 1.3rem;
		height: 1.3rem;
	}

	.feature-card h3 {
		position: relative;
		z-index: 1;
		font-size: 1.08rem;
		margin-bottom: 0.5rem;
		color: var(--text-primary);
		letter-spacing: -0.015em;
	}

	.feature-card p {
		position: relative;
		z-index: 1;
		font-size: 0.9375rem;
		color: var(--text-secondary);
		line-height: 1.55;
	}

	.health-story {
		background:
			radial-gradient(ellipse 40% 50% at 90% 80%, color-mix(in srgb, var(--accent-soft) 45%, transparent), transparent),
			var(--bg-secondary);
		border-block: 1px solid var(--border-hairline);
	}

	.health-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 3rem;
		align-items: center;
	}

	.bands {
		list-style: none;
		padding: 0;
		margin: 1.75rem 0 0;
		display: grid;
		gap: 0.7rem;
	}

	.bands li {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 0.85rem;
		padding: 0.85rem 1.05rem;
		background: var(--bg-elevated);
		border: 1px solid var(--border-soft);
		border-radius: var(--radius-md);
		font-size: 0.9rem;
		box-shadow: var(--shadow-xs);
		transition:
			background var(--duration) var(--ease-out),
			box-shadow var(--duration) var(--ease-out);
	}

	.bands li:hover {
		background: color-mix(in srgb, var(--accent-soft) 28%, var(--bg-elevated));
		box-shadow: var(--shadow-sm);
	}

	.bands span:last-child {
		color: var(--text-secondary);
		font-size: 0.8125rem;
	}

	.dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		box-shadow: 0 0 0 3px color-mix(in srgb, currentColor 12%, transparent);
	}

	.dot.thriving {
		background: var(--health-thriving);
		color: var(--health-thriving);
	}
	.dot.stable {
		background: var(--health-stable);
		color: var(--health-stable);
	}
	.dot.struggling {
		background: var(--health-struggling);
		color: var(--health-struggling);
	}

	.rings {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 1rem;
	}

	.ring-card {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 0.75rem;
		padding: 1.4rem 1.15rem 1.25rem;
		background: var(--bg-elevated);
		border: 1px solid var(--border-soft);
		border-radius: var(--radius-lg);
		min-width: 8.5rem;
		box-shadow: var(--shadow-sm);
		transition: box-shadow var(--duration) var(--ease-out);
	}

	.ring-card:hover {
		box-shadow: var(--shadow-md);
	}

	.ring-card span {
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--text-secondary);
	}

	.price-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1rem;
		align-items: stretch;
	}

	.price-card {
		position: relative;
		display: flex;
		flex-direction: column;
		padding: 1.6rem 1.45rem 1.45rem;
		background:
			linear-gradient(90deg, color-mix(in srgb, var(--accent-primary) 7%, transparent), transparent 34%),
			var(--bg-elevated);
		border: 1px solid color-mix(in srgb, var(--accent-primary) 14%, var(--border-hairline));
		border-radius: 8px;
		box-shadow: var(--shadow-xs);
		overflow: hidden;
		transition:
			box-shadow var(--duration) var(--ease-out),
			border-color var(--duration) var(--ease-out);
	}

	.price-card:hover {
		box-shadow: var(--shadow-sm);
		border-color: color-mix(in srgb, var(--accent-primary) 22%, var(--border-hairline));
	}

	.price-card::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0;
		bottom: 0;
		width: 5px;
		background: color-mix(in srgb, var(--accent-primary) 60%, var(--accent-gold));
	}

	.price-card.featured {
		background:
			linear-gradient(180deg, color-mix(in srgb, var(--accent-soft) 78%, white), transparent 42%),
			var(--bg-elevated);
		border-color: color-mix(in srgb, var(--accent-primary) 35%, var(--border-hairline));
		box-shadow:
			var(--shadow-sm),
			0 0 0 1px color-mix(in srgb, var(--accent-primary) 8%, transparent),
			0 14px 30px color-mix(in srgb, var(--accent-primary) 10%, transparent);
	}

	.price-card.featured::before {
		background: linear-gradient(180deg, var(--accent-gold), var(--accent-primary));
	}

	.price-card.featured:hover {
		box-shadow:
			var(--shadow-lg),
			0 0 0 1px color-mix(in srgb, var(--accent-primary) 12%, transparent),
			0 20px 48px color-mix(in srgb, var(--accent-primary) 16%, transparent);
	}

	.price-card.founders {
		background:
			linear-gradient(180deg, color-mix(in srgb, var(--accent-gold) 14%, white), transparent 48%),
			var(--bg-elevated);
		border-color: color-mix(in srgb, var(--accent-primary) 14%, transparent);
	}

	.price-card.founders::before {
		background: var(--accent-gold);
	}

	.ribbon {
		position: absolute;
		top: 1rem;
		right: 1rem;
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.05em;
		text-transform: uppercase;
		padding: 0.32rem 0.62rem;
		border-radius: 6px;
		background: linear-gradient(180deg, #487a56, var(--accent-primary));
		color: var(--accent-on-primary);
		box-shadow: 0 4px 12px color-mix(in srgb, var(--accent-primary) 25%, transparent);
	}

	.ribbon.soft {
		background: linear-gradient(180deg, #d4a84a, var(--accent-gold));
		color: #1f2317;
		box-shadow: 0 4px 12px color-mix(in srgb, var(--accent-gold) 30%, transparent);
	}

	.price-card h3 {
		font-size: 1.15rem;
		margin-bottom: 0.5rem;
		letter-spacing: -0.015em;
	}

	.price {
		display: flex;
		align-items: baseline;
		gap: 0.25rem;
		margin-bottom: 0.35rem;
	}

	.amount {
		font-size: 2.35rem;
		font-weight: 700;
		letter-spacing: -0.035em;
		font-variant-numeric: tabular-nums;
	}

	.per {
		color: var(--text-secondary);
		font-size: 0.95rem;
	}

	.price-note {
		color: var(--text-secondary);
		font-size: 0.875rem;
		margin-bottom: 1.35rem;
		padding-bottom: 1.15rem;
		border-bottom: 1px solid var(--border-hairline);
	}

	.price-card ul {
		list-style: none;
		padding: 0;
		margin: 0 0 1.5rem;
		display: grid;
		gap: 0.65rem;
		flex: 1;
	}

	.price-card li {
		position: relative;
		padding-left: 1.55rem;
		font-size: 0.9rem;
		color: var(--text-primary);
		line-height: 1.4;
	}

	.price-card li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.35em;
		width: 0.95rem;
		height: 0.95rem;
		border-radius: 50%;
		background:
			var(--accent-soft)
			url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 12' fill='none'%3E%3Cpath d='M2.5 6.2 5 8.7 9.5 3.5' stroke='%233c6848' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
			center / 0.7rem no-repeat;
		border: 1px solid color-mix(in srgb, var(--accent-primary) 12%, transparent);
	}

	.price-card :global(.full) {
		width: 100%;
	}

	.pricing-footnote {
		margin-top: 1.85rem;
		text-align: center;
		color: var(--text-secondary);
		font-size: 0.9375rem;
	}

	.pricing-footnote strong {
		color: var(--text-primary);
	}

	.trust {
		padding-block: 5rem;
	}

	.trust-panel {
		position: relative;
		display: grid;
		grid-template-columns: minmax(19rem, 0.86fr) minmax(0, 1.14fr);
		gap: clamp(2.5rem, 6vw, 5rem);
		align-items: start;
	}

	.trust-copy {
		position: sticky;
		top: calc(var(--header-height) + 2rem);
	}

	.trust .eyebrow {
		color: var(--accent-primary);
	}

	.trust h2 {
		max-width: 11.5ch;
		color: var(--text-primary);
	}

	.trust .section-lede {
		max-width: 38ch;
		color: var(--text-secondary);
	}

	.trust-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: 1fr;
		gap: 0;
		border-top: 1px solid color-mix(in srgb, var(--accent-primary) 14%, var(--border-hairline));
	}

	.trust-list li {
		position: relative;
		display: grid;
		grid-template-columns: 3.25rem minmax(0, 1fr);
		gap: 1.25rem;
		align-items: start;
		padding: 1.2rem 0;
		border-bottom: 1px solid color-mix(in srgb, var(--accent-primary) 14%, var(--border-hairline));
		transition:
			background var(--duration) var(--ease-out),
			border-color var(--duration) var(--ease-out);
	}

	.trust-list li:hover {
		background: color-mix(in srgb, var(--accent-soft) 34%, transparent);
		border-color: color-mix(in srgb, var(--accent-primary) 22%, var(--border-hairline));
	}

	.trust-code {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 2.25rem;
		height: 2.25rem;
		border-radius: 50%;
		color: var(--accent-primary);
		background: var(--accent-soft);
		border: 1px solid color-mix(in srgb, var(--accent-primary) 12%, transparent);
		font-size: 0.72rem;
		font-weight: 820;
		font-variant-numeric: tabular-nums;
	}

	.trust-list strong {
		display: block;
		margin-bottom: 0.2rem;
		font-size: 1.04rem;
		color: var(--text-primary);
		letter-spacing: -0.01em;
	}

	.trust-list span {
		font-size: 0.93rem;
		color: var(--text-secondary);
		line-height: 1.52;
	}

	.trust-list li > div span {
		display: block;
	}

	.download {
		padding-top: 1.5rem;
		padding-bottom: 3.25rem;
	}

	.download-card {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: end;
		gap: 2.25rem;
		padding: 2.1rem 2.2rem;
		border-radius: 8px;
		background:
			linear-gradient(90deg, color-mix(in srgb, var(--accent-gold) 10%, transparent), transparent 38%),
			linear-gradient(180deg, #436f4e 0%, #31593c 100%);
		color: var(--accent-on-primary);
		box-shadow:
			0 14px 34px color-mix(in srgb, #263722 18%, transparent),
			inset 0 1px 0 color-mix(in srgb, white 16%, transparent);
		border: 1px solid color-mix(in srgb, #1f3a28 38%, transparent);
	}

	.download-card h2 {
		color: var(--accent-on-primary);
		margin-bottom: 0.7rem;
	}

	.download-card p {
		max-width: 42ch;
		color: color-mix(in srgb, var(--accent-on-primary) 82%, transparent);
		font-size: 1rem;
		line-height: 1.65;
	}

	.download-actions {
		display: flex;
		flex-direction: column;
		align-items: stretch;
		gap: 0.85rem;
		min-width: 15.5rem;
	}

	.store-link {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		padding: 0.85rem 0.95rem;
		border-radius: 8px;
		color: #fbf9f4;
		background: #171a13;
		border: 1px solid color-mix(in srgb, white 11%, transparent);
		box-shadow:
			0 10px 22px color-mix(in srgb, #10120e 24%, transparent),
			inset 0 1px 0 color-mix(in srgb, white 10%, transparent);
		text-decoration: none;
		transition:
			background var(--duration) var(--ease-out),
			box-shadow var(--duration) var(--ease-out);
	}

	.store-link:hover {
		background: #11140f;
		box-shadow:
			0 12px 26px color-mix(in srgb, #10120e 30%, transparent),
			inset 0 1px 0 color-mix(in srgb, white 12%, transparent);
		text-decoration: none;
	}

	.device-icon {
		position: relative;
		width: 1.55rem;
		height: 2rem;
		border: 2px solid currentColor;
		border-radius: 0.42rem;
		flex: 0 0 auto;
		opacity: 0.9;
	}

	.device-icon::before {
		content: '';
		position: absolute;
		top: 0.18rem;
		left: 50%;
		width: 0.45rem;
		height: 0.12rem;
		border-radius: 99px;
		background: currentColor;
		transform: translateX(-50%);
		opacity: 0.7;
	}

	.device-icon::after {
		content: '';
		position: absolute;
		left: 50%;
		bottom: 0.16rem;
		width: 0.18rem;
		height: 0.18rem;
		border-radius: 50%;
		background: currentColor;
		transform: translateX(-50%);
		opacity: 0.7;
	}

	.store-kicker,
	.store-label {
		display: block;
		line-height: 1.1;
	}

	.store-kicker {
		margin-bottom: 0.18rem;
		color: color-mix(in srgb, #fbf9f4 56%, transparent);
		font-size: 0.72rem;
		font-weight: 650;
		letter-spacing: 0.02em;
		text-transform: uppercase;
	}

	.store-label {
		color: #fbf9f4;
		font-size: 1.05rem;
		font-weight: 760;
		letter-spacing: 0;
	}

	.download-meta {
		display: grid;
		grid-template-columns: 1fr;
		gap: 0.45rem;
		color: color-mix(in srgb, var(--accent-on-primary) 72%, transparent);
		font-size: 0.82rem;
		font-weight: 620;
	}

	.download-meta span {
		position: relative;
		padding-left: 0.85rem;
	}

	.download-meta span::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.58em;
		width: 0.35rem;
		height: 0.35rem;
		border-radius: 50%;
		background: var(--accent-gold);
	}

	@media (max-width: 960px) {
		.hero-grid,
		.health-grid {
			grid-template-columns: 1fr;
		}

		.trust-panel {
			grid-template-columns: 1fr;
		}

		.loop-composition {
			grid-template-columns: 1fr;
			gap: 2rem;
		}

		.loop-head {
			position: static;
		}

		.trust-copy {
			position: static;
		}

		.loop-head h2,
		.loop-head .section-lede {
			max-width: 42rem;
		}

		.loop-proof {
			grid-template-columns: repeat(4, 1fr);
			max-width: none;
		}

		.loop-proof span {
			justify-content: center;
			gap: 0.6rem;
			text-align: center;
		}

		.loop-proof span + span {
			border-top: 0;
			border-left: 1px solid color-mix(in srgb, var(--accent-primary) 9%, var(--border-hairline));
		}

		.feature-grid,
		.price-grid {
			grid-template-columns: 1fr;
		}

		.hero-visual {
			order: -1;
		}

		.hero {
			padding-top: 2rem;
		}
	}

	@media (max-width: 560px) {
		.loop-proof {
			grid-template-columns: 1fr;
		}

		.loop-proof span {
			justify-content: space-between;
			text-align: left;
		}

		.loop-proof span + span {
			border-left: 0;
			border-top: 1px solid color-mix(in srgb, var(--accent-primary) 9%, var(--border-hairline));
		}

		.trust-list li {
			grid-template-columns: 1fr;
			gap: 0.65rem;
		}

		.loop-grid {
			padding-left: 1.45rem;
		}

		.loop-card {
			grid-template-columns: 1fr;
			gap: 0.85rem;
			min-height: auto;
			padding: 1.15rem 1.1rem 1.2rem;
		}

		.loop-card::after {
			left: -1.24rem;
			top: 1.55rem;
		}

		.step-n {
			width: 2.7rem;
			height: 2.7rem;
		}

		.download-card {
			padding: 1.75rem;
			grid-template-columns: 1fr;
			align-items: start;
		}

		.download-actions {
			min-width: 0;
			width: 100%;
		}

		.bands li {
			grid-template-columns: auto 1fr;
		}

		.bands span:last-child {
			grid-column: 2;
		}
	}
</style>
