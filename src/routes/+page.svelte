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
		<header class="section-head">
			<p class="eyebrow">The core loop</p>
			<h2>Diagnose → Treat → Re-check → Confirm</h2>
			<p class="section-lede">
				Every competitor treats a scan as a one-shot event. Cambium’s spine is the follow-up, so care becomes a conversation with your plants, not a dead-end screenshot.
			</p>
		</header>

		<ol class="loop-grid">
			{#each loopSteps as step, i}
				<li class="loop-card" style="--i: {i}">
					<span class="step-n">{step.n}</span>
					<h3>{step.title}</h3>
					<p>{step.body}</p>
				</li>
			{/each}
		</ol>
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
					<span class="amount">$19.99</span>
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
					<span class="amount">$39.99</span>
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
	<div class="container trust-grid">
		<div>
			<p class="eyebrow">Trust</p>
			<h2>Built against the worst of the category</h2>
			<p class="section-lede left">
				Competitive research was loud: surprise charges, buried cancel buttons, identification
				locked behind a wall. Cambium’s free tier is real, cancellation is one place in the app,
				and we don’t train on your plant photos.
			</p>
		</div>
		<ul class="trust-list">
			<li>
				<strong>No unprompted paywalls</strong>
				<span>Paywalls appear only when you hit a limit or open a locked feature, never on first launch.</span>
			</li>
			<li>
				<strong>Cancel in two taps</strong>
				<span>Profile → Subscription → Manage. Direct deep link to system subscriptions.</span>
			</li>
			<li>
				<strong>Photos stay yours</strong>
				<span>On-device path keeps common IDs local. Cloud scans go only to our relay, not for model training.</span>
			</li>
			<li>
				<strong>No ads, free or paid</strong>
				<span>Caps drive upgrades, not interstitial banners between you and your plants.</span>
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
				class="store-badge"
				href="https://apps.apple.com/app/cambium"
				aria-label="Download Cambium on the App Store"
			>
				<svg viewBox="0 0 120 40" width="148" height="49" aria-hidden="true">
					<rect width="120" height="40" rx="8" fill="#1F2317" />
					<path
						fill="#FBF9F4"
						d="M24.5 20.2c0-1.8 1.5-2.7 1.5-2.7s-1-1.5-2.6-1.5c-1.1 0-2.1.7-2.6.7s-1.4-.7-2.4-.7c-1.2 0-2.4.7-3 1.9-1.3 2.3-.3 5.7.9 7.6.6.9 1.3 1.9 2.2 1.9.9 0 1.2-.6 2.3-.6s1.4.6 2.3.6 1.5-.9 2.1-1.8c.7-1 1-2 1-2.1-.1 0-1.9-.7-1.9-2.8zm-1.7-5c.7-.8 1.1-1.9 1-3-.9.1-2 .6-2.7 1.4-.6.7-1.2 1.8-1 2.9 1 .1 2-.5 2.7-1.3z"
					/>
					<text x="36" y="15" fill="#9BA08D" font-size="6" font-family="system-ui,sans-serif">
						Download on the
					</text>
					<text
						x="36"
						y="28"
						fill="#FBF9F4"
						font-size="12"
						font-weight="600"
						font-family="system-ui,sans-serif">App Store</text
					>
				</svg>
			</a>
			<p class="domain-hint">getcambiumapp.com</p>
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
		gap: 0.5rem 1rem;
		list-style: none;
		padding: 0;
		margin: 1.5rem 0 0;
	}

	.trust-pills li {
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--text-secondary);
		display: inline-flex;
		align-items: center;
		gap: 0.4rem;
	}

	.trust-pills li::before {
		content: '';
		width: 6px;
		height: 6px;
		border-radius: 50%;
		background: var(--accent-primary);
		opacity: 0.7;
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
		background: var(--bg-secondary);
		border-block: 1px solid var(--border-hairline);
	}

	.loop-grid {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 1rem;
	}

	.loop-card {
		background: var(--bg-primary);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-lg);
		padding: 1.35rem 1.25rem 1.5rem;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
		min-height: 100%;
	}

	.step-n {
		font-size: 0.75rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		color: var(--accent-primary);
		font-variant-numeric: tabular-nums;
	}

	.loop-card h3 {
		font-size: 1.2rem;
		color: var(--text-primary);
	}

	.loop-card p {
		font-size: 0.9375rem;
		color: var(--text-secondary);
	}

	.feature-grid {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 1rem;
	}

	.feature-card {
		padding: 1.5rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-lg);
	}

	.icon {
		width: 2.5rem;
		height: 2.5rem;
		display: grid;
		place-items: center;
		border-radius: var(--radius-sm);
		background: var(--accent-soft);
		color: var(--accent-primary);
		margin-bottom: 1rem;
	}

	.icon svg {
		width: 1.25rem;
		height: 1.25rem;
	}

	.feature-card h3 {
		font-size: 1.05rem;
		margin-bottom: 0.45rem;
		color: var(--text-primary);
	}

	.feature-card p {
		font-size: 0.9375rem;
		color: var(--text-secondary);
	}

	.health-story {
		background: var(--bg-secondary);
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
		gap: 0.75rem;
	}

	.bands li {
		display: grid;
		grid-template-columns: auto 1fr auto;
		align-items: center;
		gap: 0.75rem;
		padding: 0.75rem 1rem;
		background: var(--bg-primary);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-md);
		font-size: 0.9rem;
	}

	.bands span:last-child {
		color: var(--text-secondary);
		font-size: 0.8125rem;
	}

	.dot {
		width: 10px;
		height: 10px;
		border-radius: 50%;
	}

	.dot.thriving {
		background: var(--health-thriving);
	}
	.dot.stable {
		background: var(--health-stable);
	}
	.dot.struggling {
		background: var(--health-struggling);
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
		gap: 0.65rem;
		padding: 1.25rem 1rem;
		background: var(--bg-primary);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-lg);
		min-width: 8rem;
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
		padding: 1.75rem 1.5rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-xl);
	}

	.price-card.featured {
		background: var(--bg-primary);
		border-color: var(--accent-primary);
		box-shadow: 0 12px 40px color-mix(in srgb, var(--accent-primary) 12%, transparent);
	}

	.price-card.founders {
		background: var(--accent-soft);
		border-color: transparent;
	}

	.ribbon {
		position: absolute;
		top: 1rem;
		right: 1rem;
		font-size: 0.65rem;
		font-weight: 700;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		padding: 0.25rem 0.55rem;
		border-radius: var(--radius-pill);
		background: var(--accent-primary);
		color: var(--accent-on-primary);
	}

	.ribbon.soft {
		background: var(--accent-primary);
	}

	.price-card h3 {
		font-size: 1.15rem;
		margin-bottom: 0.5rem;
	}

	.price {
		display: flex;
		align-items: baseline;
		gap: 0.25rem;
		margin-bottom: 0.35rem;
	}

	.amount {
		font-size: 2.25rem;
		font-weight: 700;
		letter-spacing: -0.03em;
		font-variant-numeric: tabular-nums;
	}

	.per {
		color: var(--text-secondary);
		font-size: 0.95rem;
	}

	.price-note {
		color: var(--text-secondary);
		font-size: 0.875rem;
		margin-bottom: 1.25rem;
	}

	.price-card ul {
		list-style: none;
		padding: 0;
		margin: 0 0 1.5rem;
		display: grid;
		gap: 0.55rem;
		flex: 1;
	}

	.price-card li {
		position: relative;
		padding-left: 1.4rem;
		font-size: 0.9rem;
		color: var(--text-primary);
	}

	.price-card li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.45em;
		width: 0.55rem;
		height: 0.55rem;
		border-radius: 50%;
		background: var(--accent-primary);
		opacity: 0.85;
	}

	.price-card :global(.full) {
		width: 100%;
	}

	.pricing-footnote {
		margin-top: 1.75rem;
		text-align: center;
		color: var(--text-secondary);
		font-size: 0.9375rem;
	}

	.pricing-footnote strong {
		color: var(--text-primary);
	}

	.trust-grid {
		display: grid;
		grid-template-columns: 0.9fr 1.1fr;
		gap: 3rem;
		align-items: start;
	}

	.trust-list {
		list-style: none;
		padding: 0;
		margin: 0;
		display: grid;
		gap: 0.85rem;
	}

	.trust-list li {
		padding: 1.15rem 1.25rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-lg);
		display: grid;
		gap: 0.3rem;
	}

	.trust-list strong {
		font-size: 1rem;
		color: var(--text-primary);
	}

	.trust-list span {
		font-size: 0.9rem;
		color: var(--text-secondary);
	}

	.download {
		padding-top: 2rem;
		padding-bottom: 3rem;
	}

	.download-card {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 2rem;
		padding: 2.5rem;
		border-radius: var(--radius-xl);
		background:
			radial-gradient(ellipse 60% 80% at 90% 20%, color-mix(in srgb, var(--accent-soft) 80%, transparent), transparent),
			var(--accent-primary);
		color: var(--accent-on-primary);
	}

	.download-card h2 {
		color: var(--accent-on-primary);
		margin-bottom: 0.65rem;
	}

	.download-card p {
		max-width: 40ch;
		opacity: 0.9;
		font-size: 1.05rem;
	}

	.download-actions {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 0.75rem;
	}

	.store-badge {
		display: block;
		transition: transform var(--duration) var(--ease-out);
	}

	.store-badge:hover {
		transform: translateY(-2px);
		text-decoration: none;
	}

	.domain-hint {
		font-size: 0.8rem !important;
		opacity: 0.7 !important;
		font-variant-numeric: tabular-nums;
	}

	@media (max-width: 960px) {
		.hero-grid,
		.health-grid,
		.trust-grid {
			grid-template-columns: 1fr;
		}

		.loop-grid {
			grid-template-columns: 1fr 1fr;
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
		.loop-grid {
			grid-template-columns: 1fr;
		}

		.download-card {
			padding: 1.75rem;
		}

		.bands li {
			grid-template-columns: auto 1fr;
		}

		.bands span:last-child {
			grid-column: 2;
		}
	}
</style>
