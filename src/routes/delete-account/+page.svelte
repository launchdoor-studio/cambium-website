<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title="Delete your Cambium data"
	description="Delete your Cambium account, local Garden data, and synced Garden data."
	path="/delete-account"
/>

<article class="legal">
	<div class="container prose">
		<p class="eyebrow">Data controls</p>
		<h1>Delete your Cambium data</h1>
		<p class="lede">
			Cambium has no accounts since iPhone version 1.3.7 and Android version 1.0.6, and keeps your Garden
			on your device. If you signed in to an earlier version, you can also delete that account
			and its synced Garden.
		</p>

		<section>
			<h2>Delete your Cambium account</h2>
			<p>
				<strong>In the current apps (iPhone 1.3.7, Android 1.0.6, or later):</strong> email us from the address you signed in with,
				using the button below, and we will delete the account for you.
			</p>
			<p>
				<strong>In an earlier version:</strong> open Cambium → Settings → Account →
				Delete Cambium account, confirm your identity, review the subscription warning, and confirm.
				If that control is unavailable, email us instead.
			</p>
			<p>
				Either way, we remove the Firebase authentication account, its RevenueCat customer record and
				cached entitlement status, and synchronized Garden records and photos.
			</p>
			<a class="request" href="mailto:hello@launchdoor.studio?subject=Delete%20my%20Cambium%20account">
				Email us to delete your account
			</a>
		</section>

		<section>
			<h2>Remove or delete a Garden</h2>
			<p>
				In the current apps, use Settings → Delete Garden from this iPhone, or Delete Garden from this
				phone on Android. In apps with
				sign-in, “Remove from this device” turns sync off and clears the local copy without deleting
				the synced Garden, while “Delete Garden everywhere” deletes both. Deletion cannot be undone.
			</p>
			<a class="request" href="mailto:hello@launchdoor.studio?subject=Cambium%20data%20deletion%20help">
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
				<li>Deleting local or cloud Garden data does not cancel a subscription. Cancel it separately through Cambium Settings or the App Store or Google Play account used to buy it.</li>
				<li>Purchase records retained by Apple or Google Play are governed by the applicable store policies.</li>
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
