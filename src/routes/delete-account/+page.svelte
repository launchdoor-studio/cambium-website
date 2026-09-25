<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title="Delete your Cambium data"
	description="Delete your Cambium account, local Garden data, and monthly usage identity."
	path="/delete-account"
/>

<article class="legal">
	<div class="container prose">
		<p class="eyebrow">Data controls</p>
		<h1>Delete your Cambium data</h1>
		<p class="lede">
			On iPhone, signing in turns on sync for your account Garden across supported Apple devices;
			guest plants stay local until you add them. The current Android app keeps its Garden locally.
		</p>

		<section>
			<h2>Delete your Cambium account</h2>
			<p>
				On iPhone, open Cambium → Settings → Account → Delete Cambium account. Confirm your identity with a
				linked sign-in method, review the subscription warning, and confirm deletion. Cambium removes
				the Firebase authentication account, its RevenueCat customer record, synchronized Garden
				records and photos, and cached entitlement status. If the in-app control is unavailable,
				contact support below.
			</p>
			<a class="request" href="mailto:support@getcambiumapp.com?subject=Cambium%20account%20deletion%20help">
				Get account deletion help
			</a>
		</section>

		<section>
			<h2>Remove or delete a Garden</h2>
			<p>
				On iPhone, when sync is enabled, “Remove from this device” disables sync and clears that account’s
				local cache without deleting its cloud Garden. “Delete Garden everywhere” deletes the
				synchronized Garden and its local copy while keeping the account. On either platform, local-only
				users can delete local Garden data and reset the random identity used for monthly limits
				where that control is available.
				Deletion cannot be undone.
			</p>
			<a class="request" href="mailto:support@getcambiumapp.com?subject=Cambium%20data%20deletion%20help">
				Get deletion help
			</a>
		</section>

		<section>
			<h2>What gets deleted</h2>
			<ul>
				<li>Your Firebase account, RevenueCat customer record, and synchronized Garden, when you delete your account.</li>
				<li>Saved plants, cover photos, scans, diagnoses, and care profiles.</li>
				<li>Recovery episodes, comparison photos, notes, treatment progress, and reminders.</li>
				<li>The random monthly-usage identity, only if you choose the reset option.</li>
			</ul>
		</section>

		<section>
			<h2>Important details</h2>
			<ul>
				<li>Deletion cannot be undone.</li>
				<li>Removing a Garden from one device does not delete its synchronized cloud copy.</li>
				<li>Deleting local or cloud Garden data does not cancel an App Store subscription. Cancel it separately through Cambium Settings or your App Store account.</li>
				<li>Purchase records retained by Apple are governed by App Store policies.</li>
				<li>Uninstalling Cambium also removes local app data, subject to your device backup settings.</li>
			</ul>
		</section>

		<p class="back"><a href="/">← Back to Cambium</a></p>
	</div>
</article>

<style>
	.legal { padding: 3.5rem 0 5rem; }
	.eyebrow { font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-primary); margin-bottom: 0.75rem; }
	.prose { max-width: 46rem; }
	h1 { font-size: clamp(2rem, 4vw, 2.75rem); color: var(--text-primary); }
	.lede { margin-top: 1rem; margin-bottom: 2.5rem; font-size: 1.12rem; }
	section { margin-bottom: 2rem; }
	h2 { font-size: 1.2rem; margin-bottom: 0.75rem; color: var(--text-primary); }
	p, li { color: var(--text-secondary); font-size: 1.02rem; line-height: 1.65; }
	ul { padding-left: 1.3rem; display: grid; gap: 0.55rem; }
	a { color: var(--accent-primary); }
	.request { display: inline-flex; margin-top: 0.75rem; padding: 0.85rem 1.1rem; border-radius: 999px; color: white; background: var(--accent-primary); font-weight: 700; text-decoration: none; }
	.back { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--border-hairline); }
	.back a { font-weight: 600; text-decoration: none; }
</style>
