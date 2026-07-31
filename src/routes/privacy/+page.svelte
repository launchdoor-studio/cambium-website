<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	const updated = 'July 20, 2026';
</script>

<Seo
	title="Privacy Policy | Cambium"
	description="How Cambium handles plant photos, account information, purchases, and Garden data."
	path="/privacy"
/>

<article class="privacy">
	<div class="container prose">
		<p class="eyebrow">Legal</p>
		<h1>Privacy Policy</h1>
		<p class="meta">Last updated: {updated}</p>

		<section>
			<h2>Overview</h2>
			<p>
				Cambium is a plant-identification and care application provided by MaskedSyntax. You can
				scan plants and keep a local Garden without creating an account. Signing in is optional
				and enables private cross-device synchronization. This policy describes what Cambium
				actually does with your information today, not what we plan to build.
			</p>
		</section>

		<section>
			<h2>Information we process</h2>
			<ul>
				<li>
					<strong>Plant photos and scan results:</strong> every photo submitted for identification
					or diagnosis is sent from the app to CambiumRelay (our server), which forwards it to
					OpenAI's API to produce a result. This happens for every scan — Cambium does not identify
					plants on your device. CambiumRelay does not intentionally retain the submitted image
					after completing the request. OpenAI's handling of the image while processing it is
					governed by
					<a href="https://openai.com/enterprise-privacy/" target="_blank" rel="noopener"
						>OpenAI's own API data usage policies</a
					>, which are separate from this policy; under OpenAI's standard API terms, data sent
					through their API is not used to train their models.
				</li>
				<li>
					<strong>Garden data:</strong> plant names, care information, photos, diagnoses, and saved
					scan history are stored on your device. If you sign in, this information is also stored
					in Cambium's private Supabase database and Storage bucket so it can sync across devices.
					Cloud rows and photos are restricted to your account by database access rules.
				</li>
				<li>
					<strong>Account information:</strong> when you use Apple or Google sign-in, we receive an
					account identifier and available profile information, such as your name and email
					address. Supabase Auth manages the account session; Cambium does not receive or store your
					Apple or Google password.
				</li>
				<li>
					<strong>Usage information:</strong> a randomly generated installation identifier and
					monthly scan and diagnosis counts are sent to CambiumRelay to enforce free-plan limits and
					prevent abuse. If you have an active purchase, the App Store receipt for that purchase,
					signed by Apple, is sent so the relay can confirm it and bypass those limits. It identifies
					which Cambium product you bought and when it expires, and — if you are signed in — the
					Cambium account it belongs to. It never includes card or bank details, and the relay
					verifies it and discards it rather than storing it. Cambium can also send optional,
					aggregate product events such as onboarding completion, scan success, or a broad error
					category. These events do not include photos, plant names, results, diagnoses, notes,
					account identifiers, advertising identifiers, or the installation identifier, and can be
					disabled in Profile.
				</li>
				<li>
					<strong>Purchase information:</strong> Apple processes payment details directly and is the
					only payment processor. Cambium receives only what unlocking paid features requires —
					the product, its expiry, and the Cambium account it belongs to when you are signed in —
					and never your card or bank details.
				</li>
				<li>
					<strong>Support messages:</strong> if you contact support, we receive the information you
					choose to include, along with basic app version and platform diagnostics attached
					automatically by the in-app support form.
				</li>
			</ul>
		</section>

		<section>
			<h2>What Cambium does not do</h2>
			<p>
				Cambium does not sell personal information. Cambium does not include advertising SDKs,
				third-party analytics SDKs, or crash-reporting SDKs of any kind. Optional first-party
				aggregate product metrics do not create a behavioral profile and are retained for no more
				than 30 days. We do not use your photos to train a Cambium model. Watering and care reminders are
				scheduled entirely on your device; no notification content or push token is sent to a
				server.
			</p>
		</section>

		<section>
			<h2>How information is used</h2>
			<p>
				We use this information to identify plants, provide diagnoses and care guidance, save and
				sync your Garden, operate purchases, enforce usage limits, respond to support requests, and
				protect the service.
			</p>
		</section>

		<section>
			<h2>Service providers</h2>
			<p>
				Cambium relies on Supabase for authentication, database, and private photo storage;
				Cloudflare for CambiumRelay and usage counters; OpenAI for image-based plant analysis;
				Apple for distribution, payment processing, and sign-in; and Google for sign-in. These
				providers process information only as needed to provide their services and under their own
				applicable terms and privacy policies.
			</p>
		</section>

		<section>
			<h2>Retention and deletion</h2>
			<p>
				Local Garden data remains on your device until you delete the relevant plant data, clear
				the app's storage, or uninstall the app. Synced Garden data — including plants, care
				profiles, scans, diagnoses, treatment steps, recovery episodes, and stored scan photos —
				remains in Supabase while your account is active.
			</p>
			<p>
				Account deletion is currently a manual, request-based process: email us or use our <a
					href="/delete-account">account deletion page</a
				>. When we complete a deletion request, we delete your account and its associated database
				records and stored photos. We aim to complete verified requests within 30 days. Deleting
				your account does not remove data that only exists locally on a device — remove that by
				deleting the relevant plants in the app or uninstalling it.
			</p>
		</section>

		<section>
			<h2>Your choices</h2>
			<ul>
				<li>Use scanning and local Garden storage without signing in.</li>
				<li>Export your local data as JSON from Profile → Export my data.</li>
				<li>Disable notification permission in your device settings.</li>
				<li>Sign out from Profile at any time.</li>
				<li>Request deletion of your account and cloud-synced data at any time (see above).</li>
				<li
					>Manage or cancel a subscription through Profile → Manage store subscription, or directly
					in your App Store account.</li
				>
			</ul>
		</section>

		<section>
			<h2>Children</h2>
			<p>
				Cambium is not directed to children under 13, and we do not knowingly collect personal
				information from children under 13.
			</p>
		</section>

		<section>
			<h2>Changes and contact</h2>
			<p>
				We may update this policy when the product or legal requirements change. The updated date
				will be shown above. Questions or privacy requests can be sent to
				<a href="mailto:aftaab@aftaab.dev">aftaab@aftaab.dev</a>, or see our
				<a href="/support">Support page</a>.
			</p>
		</section>

		<p class="back"><a href="/">← Back to Cambium</a></p>
	</div>
</article>

<style>
	.privacy { padding: 3.5rem 0 5rem; }
	.eyebrow { font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-primary); margin-bottom: 0.75rem; }
	.prose { max-width: 46rem; }
	h1 { font-size: clamp(2rem, 4vw, 2.75rem); color: var(--text-primary); }
	.meta { margin-top: 0.75rem; margin-bottom: 2.5rem; color: var(--text-secondary); font-size: 0.9375rem; }
	section { margin-bottom: 2rem; }
	h2 { font-size: 1.2rem; margin-bottom: 0.75rem; color: var(--text-primary); }
	p, li { color: var(--text-secondary); font-size: 1.02rem; line-height: 1.65; }
	ul { margin: 0; padding-left: 1.2rem; display: grid; gap: 0.65rem; }
	li strong { color: var(--text-primary); }
	a { color: var(--accent-primary); }
	.back { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--border-hairline); }
	.back a { font-weight: 600; text-decoration: none; }
</style>
