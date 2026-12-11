<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	import Button from '$lib/components/Button.svelte';
	import { APP_STORE_URL, PLAY_STORE_URL } from '$lib/appStore';
	import appleIcon from '$lib/assets/apple.svg';
	import googlePlayIcon from '$lib/assets/google-play.svg';

	const siteUrl = 'https://www.getcambiumapp.com';
	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'WebPage',
		name: 'Download Cambium for iPhone and Android',
		url: `${siteUrl}/download`,
		description: 'Choose the App Store or Google Play to get Cambium, the plant identification and care app.'
	};
</script>

<Seo
	title="Download Cambium for iPhone & Android | Plant Care App"
	description="Get Cambium on the App Store or Google Play. Identify plants, check visible health, follow care plans and track recovery in your Garden. Free to try."
	path="/download"
	{jsonLd}
/>

<section class="hero container">
	<div class="hero-copy">
		<p class="eyebrow">Cambium for your phone</p>
		<h1>Know what it is.<br /><em>Know what it needs.</em></h1>
		<p class="lede">Take a photo to identify a likely plant, check its visible health, follow a care plan, and keep it in your Garden. Choose your phone’s store below to get started.</p>
		<div class="hero-actions">
			<Button href={APP_STORE_URL} variant="primary" storeIcon="apple">App Store</Button>
			<Button href={PLAY_STORE_URL} variant="secondary" storeIcon="google-play">Google Play</Button>
		</div>
		<div class="quick-facts" aria-label="Download facts">
			<span>Available on iPhone and Android</span>
			<span>Free to try</span>
			<span>No account required to start</span>
		</div>
	</div>
	<div class="hero-art" aria-hidden="true">
		<div class="icon-plate"><img src="/cambium-logo.png" alt="" width="512" height="512" /></div>
		<p>Identify <span>→</span> Observe <span>→</span> Care</p>
	</div>
</section>

<section class="stores" aria-labelledby="choose-store">
	<div class="container">
		<div class="section-head">
			<p class="eyebrow">Choose your store</p>
			<h2 id="choose-store">Download Cambium</h2>
			<p>These buttons open Cambium’s official store listings. Your store shows the current device requirements, local pricing, and available purchases before you choose a plan.</p>
		</div>
		<div class="store-grid">
			<article class="store-card ios">
				<img src={appleIcon} alt="" width="32" height="32" />
				<p class="platform">For iPhone</p>
				<h3>App Store</h3>
				<p>Identify plants, check visible health, follow care plans and track recovery in your Garden.</p>
				<Button href={APP_STORE_URL} variant="primary" storeIcon="apple">Download on the App Store</Button>
			</article>
			<article class="store-card android">
				<img src={googlePlayIcon} alt="" width="32" height="32" />
				<p class="platform">For Android</p>
				<h3>Google Play</h3>
				<p>Identify plants, check visible health, follow care plans, track recovery and get watering reminders.</p>
				<Button href={PLAY_STORE_URL} variant="secondary" storeIcon="google-play">Get it on Google Play</Button>
			</article>
		</div>
	</div>
</section>

<section class="how container" aria-labelledby="how-title">
	<div class="section-head">
		<p class="eyebrow">Your first few minutes</p>
		<h2 id="how-title">Start with one plant.</h2>
	</div>
	<ol class="steps">
		<li><span>01</span><div><h3>Scan or choose a photo</h3><p>Cambium suggests a likely identification. Check the result against the plant in front of you; a photo is an estimate.</p></div></li>
		<li><span>02</span><div><h3>Read the care basics</h3><p>Use the light, watering, and other care information as a starting point. Check the potting mix and your home’s conditions before changing care.</p></div></li>
		<li><span>03</span><div><h3>Save it in your Garden</h3><p>Keep the plant and its details handy so you can notice what changes over time.</p></div></li>
	</ol>
</section>

<section class="details container" aria-labelledby="details-title">
	<div>
		<p class="eyebrow">Before you install</p>
		<h2 id="details-title">A few useful details.</h2>
	</div>
	<div class="detail-list">
		<div><h3>Can I try it for free?</h3><p>Yes. You can start identifying plants without a purchase or an account. See <a href="/#pricing">plans and allowances</a>; the store shows your final local terms.</p></div>
		<div><h3>Do I need to sign in?</h3><p>No account is required to start. Your guest Garden stays on your device. Sign-in is available for account features where supported.</p></div>
		<div><h3>Can a scan diagnose every problem?</h3><p>No. A photo can help you examine visible clues, but it cannot test roots or soil. For hands-on checks, explore our <a href="/plant-health">plant health guides</a>.</p></div>
		<div><h3>Need help?</h3><p>Visit <a href="/support">support</a> for app questions and <a href="/privacy">privacy</a> for how plant photos and Garden data are handled.</p></div>
	</div>
</section>

<style>
	.hero { display: grid; grid-template-columns: minmax(0, 1.2fr) minmax(17rem, .8fr); gap: clamp(2rem, 6vw, 5rem); align-items: center; padding-block: clamp(3.5rem, 8vw, 7rem); }
	.eyebrow { color: var(--accent-primary); font-size: .76rem; font-weight: 800; letter-spacing: .16em; text-transform: uppercase; margin-bottom: 1rem; }
	h1 { font: 600 clamp(3.1rem, 6.4vw, 5.8rem)/1.04 var(--font-serif); letter-spacing: -.045em; }
	h1 em { color: var(--accent-primary); font-weight: 500; }
	.lede { max-width: 38rem; margin-top: 1.5rem; font-size: clamp(1.1rem, 1.8vw, 1.3rem); line-height: 1.6; color: var(--text-secondary); }
	.hero-actions { display: flex; flex-wrap: wrap; gap: .75rem; margin-top: 1.75rem; }
	.quick-facts { display: flex; flex-wrap: wrap; gap: .6rem; margin-top: 1.7rem; }
	.quick-facts span { padding: .47rem .72rem; border: 1px solid var(--border-soft); border-radius: var(--radius-pill); background: var(--bg-elevated); color: var(--text-secondary); font-size: .8rem; font-weight: 650; }
	.hero-art { display: grid; place-items: center; gap: 1.1rem; min-height: 21rem; padding: 2rem; border: 1px solid var(--border-soft); border-radius: var(--radius-xl); background: radial-gradient(circle at 50% 40%, #fff 0%, var(--accent-soft) 100%); box-shadow: var(--shadow-md); }
	.icon-plate { width: min(70%, 15rem); aspect-ratio: 1; overflow: hidden; border-radius: 25%; box-shadow: 0 20px 55px #294d3133; }
	.icon-plate img { width: 100%; height: 100%; object-fit: cover; }
	.hero-art p { font-size: .76rem; font-weight: 800; letter-spacing: .08em; text-transform: uppercase; color: var(--accent-primary); }
	.hero-art span { margin-inline: .5rem; color: var(--accent-gold); }
	.stores { padding-block: clamp(3.5rem, 7vw, 5.5rem); background: var(--bg-secondary); border-block: 1px solid var(--border-hairline); }
	.section-head { max-width: 40rem; margin-bottom: 2rem; }
	.section-head h2, .details h2 { font: 600 clamp(2.3rem, 4vw, 3.6rem)/1.1 var(--font-serif); letter-spacing: -.03em; }
	.section-head > p:not(.eyebrow) { margin-top: 1rem; color: var(--text-secondary); }
	.store-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 1.2rem; }
	.store-card { display: flex; flex-direction: column; align-items: flex-start; min-width: 0; min-height: 20rem; padding: clamp(1.5rem, 3vw, 2.2rem); border-radius: var(--radius-lg); border: 1px solid var(--border-soft); background: var(--bg-elevated); box-shadow: var(--shadow-sm); }
	.store-card > img { width: 3rem; height: 3rem; padding: .65rem; border-radius: .9rem; background: var(--accent-primary); object-fit: contain; }
	.store-card .platform { margin-top: 1.2rem; color: var(--accent-primary); font-size: .76rem; font-weight: 800; letter-spacing: .12em; text-transform: uppercase; }
	.store-card h3 { margin-top: .4rem; font: 600 2rem var(--font-serif); }
	.store-card > p:not(.platform) { max-width: 27rem; margin: .8rem 0 1.6rem; color: var(--text-secondary); }
	.store-card :global(.btn) { margin-top: auto; }
	.how { padding-block: clamp(3.5rem, 7vw, 6rem); }
	.steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 1rem; margin: 0; padding: 0; list-style: none; }
	.steps li { padding: 1.5rem; border: 1px solid var(--border-soft); border-radius: var(--radius-md); }
	.steps li > span { color: var(--accent-gold); font: 600 2rem var(--font-serif); }
	.steps h3 { margin: 1.2rem 0 .5rem; font: 600 1.4rem var(--font-serif); }
	.steps p { color: var(--text-secondary); font-size: .9rem; }
	.details { display: grid; grid-template-columns: minmax(15rem, .75fr) minmax(0, 1.25fr); gap: clamp(2rem, 6vw, 6rem); padding-block: 1rem 3rem; }
	.detail-list > div { padding-block: 1.2rem; border-top: 1px solid var(--border-soft); }
	.detail-list h3 { font: 600 1.25rem var(--font-serif); }
	.detail-list p { margin-top: .45rem; color: var(--text-secondary); }
	@media (max-width: 800px) { .hero, .details { grid-template-columns: 1fr; } .hero-art { min-height: 16rem; } .steps { grid-template-columns: 1fr; } }
	@media (max-width: 600px) { .hero-art { display: none; } .hero-actions :global(.btn) { flex: 1 1 11rem; } .store-grid { grid-template-columns: 1fr; } .store-card { min-height: 18rem; } .store-card :global(.btn) { width: 100%; } }
</style>
