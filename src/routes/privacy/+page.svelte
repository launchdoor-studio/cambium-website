<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	const updated = 'August 9, 2026';
</script>

<Seo
	title="Privacy Policy | Cambium"
	description="How Cambium handles plant photos, purchases, anonymous usage limits, and local Garden data."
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
				Cambium is a plant-identification and care application provided by MaskedSyntax. It does
				not require or offer an account. Your Garden is stored locally on your iPhone. Plant
				photos are sent for analysis only when you choose to identify a plant or check its visible
				health. This policy describes what Cambium does today.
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
					<strong>Garden data:</strong> plant names, care information, photos, diagnoses, notes,
					treatment progress, and scan history are stored on your iPhone using Apple’s local data
					storage. Cambium does not upload this Garden to a cloud database. An export leaves the
					app only when you explicitly share the generated file.
				</li>
				<li>
					<strong>Usage information:</strong> a randomly generated installation identifier and
					monthly scan and diagnosis counts are sent to CambiumRelay to enforce free-plan limits and
					prevent abuse. If you have an active purchase, the App Store receipt for that purchase,
					signed by Apple, is sent so the relay can confirm it and bypass those limits. It identifies
					which Cambium product you bought and when it expires. It never includes card or bank details, and the relay
					verifies it and discards it rather than storing it. Cambium can also send optional,
					aggregate product events such as onboarding completion, scan success, or a broad error
					category. These events do not include photos, plant names, results, diagnoses, notes,
					account identifiers, advertising identifiers, or the installation identifier, and can be
					disabled in Settings.
				</li>
				<li>
					<strong>Purchase information:</strong> Apple processes payment details directly and is the
					only payment processor. Cambium receives only what unlocking paid features requires —
					the product and its expiry — and never your card or bank details.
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
				We use this information to identify plants, provide visible-health and care guidance,
				operate purchases, enforce usage limits, respond to support requests, and
				protect the service.
			</p>
		</section>

		<section>
			<h2>Service providers</h2>
			<p>
				Cambium relies on Cloudflare for CambiumRelay and anonymous usage counters; OpenAI for
				image-based plant analysis; and Apple for local app storage, distribution, and payment
				processing. Cambium sends OpenAI a hashed safety identifier rather than its installation
				UUID and requests that API responses are not stored. These
				providers process information only as needed to provide their services and under their own
				applicable terms and privacy policies.
			</p>
		</section>

		<section>
			<h2>Retention and deletion</h2>
			<p>
				Local Garden data remains on your device until you delete a plant, choose Delete all local
				data in Settings, or uninstall the app. CambiumRelay keeps monthly counters associated
				with a random installation identifier only as long as needed to enforce the free tier.
			</p>
			<p>
				There is no Cambium account or cloud Garden to request that we delete. See our <a
					href="/delete-account">data deletion instructions</a> for local deletion and monthly-usage
				identity reset. Support messages remain in our support mailbox as needed to respond and
				maintain ordinary business records.
			</p>
		</section>

		<section>
			<h2>Your choices</h2>
			<ul>
				<li>Use scanning and local Garden storage without an account.</li>
				<li>Export your local data as JSON from Settings → Export my data.</li>
				<li>Delete all Garden data and optionally reset the usage identity from Settings.</li>
				<li>Disable notification permission in your device settings.</li>
				<li
					>Manage or cancel a subscription through Settings → Manage subscription, or directly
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
				<a href="mailto:support@getcambiumapp.com">support@getcambiumapp.com</a>, or see our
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
