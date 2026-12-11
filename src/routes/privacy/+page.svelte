<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	const updated = 'December 11, 2026';
</script>

<Seo
	title="Privacy Policy | Cambium"
	description="How Cambium handles plant photos, purchases, usage limits, and account Garden sync."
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
				Cambium is a plant-identification and care application provided by Launchdoor Studio. A
				Cambium account is optional for free use on iOS and Android; new purchases require sign-in.
				Existing App Store purchases can still be restored without an account.
				Your guest Garden is stored locally. When you sign in, sync turns on for your account Garden
				across supported devices using the same Cambium account; you can turn sync off in Settings. Plant
				photos are sent for analysis only when you choose to identify a plant or check its visible
				health. This policy describes what Cambium does today.
			</p>
		</section>

		<section>
			<h2>Information we process</h2>
			<ul>
				<li>
				<strong>Account information:</strong> if you choose to sign in, Firebase Authentication
					processes your email address, provider account identifier, Firebase user identifier, and
					any name you choose to share through Apple or Google. Cambium uses the Firebase identifier
				to connect purchase access to your account and, when you sign in, to keep
					each Garden separated under the correct account.
				</li>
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
					through their API is not used to train their models. To help OpenAI detect abuse, each
					request also carries a one-way hash of the app's random installation identifier; OpenAI
					does not receive the identifier itself.
				</li>
				<li>
					<strong>Garden data:</strong> plant names, care information, photos, diagnoses, notes,
					treatment progress, and scan history are stored in private app storage on your device.
				When you sign in, account Garden records and normalized Garden photos are also
					stored in Google Cloud Firestore and Firebase Storage under your Firebase account so they
				can synchronize across supported iOS and Android devices. Your guest Garden stays local until you choose
					to add it to the account, and Cambium never replaces either Garden silently. You can turn
					sync off in Settings. An export leaves the app
					only when you explicitly share the generated file.
				</li>
				<li>
					<strong>Usage information:</strong> a randomly generated installation identifier and
					monthly scan counts are sent to CambiumRelay to enforce free-plan limits and prevent abuse.
					Identification, diagnosis and recovery re-check counts enforce the applicable plan limits. Signed-in usage is associated with your Firebase account; free guest usage uses the installation identifier.
					If you have an active Apple purchase, its App Store receipt can be sent so the relay can
					confirm your access. It identifies the product and expiry, but contains no card or bank
					details; the relay verifies it and discards it rather than storing it.
				</li>
				<li>
					<strong>Optional product usage measurement:</strong> on app versions that support usage sharing,
					Cambium asks before collecting selected actions and their outcomes, your plan and any
					purchased product type, app version, platform, language, store country, session, a coarse
					time-since-install range, and a random installation identifier through CambiumRelay. With your
					permission, these records help us understand first use, return visits, and upgrades after
					a free allowance. They do not include plant photos, plant names, diagnosis text, notes,
					email, or account identity, and are not used for advertising or cross-app tracking.
					Scanning works whether or not you share usage. Earlier versions may send optional
					aggregate events without this installation linkage; those legacy events expire within 30 days.
				</li>
				<li>
					<strong>Purchase information:</strong> Apple processes iOS purchase payments and Google Play processes Android purchase payments.
					Cambium and RevenueCat receive the product, purchase status, trial status, store, and expiry
					needed to unlock paid features. They never receive your card or bank
					details. Existing purchases can still be verified directly from Apple without an account.
				</li>
				<li>
					<strong>Support messages:</strong> if you contact support, we receive the information you
					choose to include. The app pre-fills its version and platform in a support
					email draft; you can edit or remove those details before sending.
				</li>
			</ul>
		</section>

		<section>
			<h2>Website analytics</h2>
			<p>
				On this website, Vercel Web Analytics measures aggregate page visits and referral
				sources. When someone follows an App Store or Google Play link, a small Cloudflare
				endpoint records the store name and website page path as an aggregate click count.
				We do not send plant photos, Garden data, account identifiers, or form contents to
				website analytics. This website measurement is separate from the Cambium mobile apps.
			</p>
		</section>

		<section>
			<h2>What Cambium does not do</h2>
			<p>
				Cambium does not sell personal information. The mobile apps do not include advertising SDKs,
				third-party analytics SDKs, or crash-reporting SDKs. Firebase Authentication and RevenueCat
				are used for account and purchase functionality, not advertising or cross-app tracking.
				Optional usage measurement stays within Cambium's first-party service and is not joined
				to your Firebase or RevenueCat account identity. We do not use your photos to train
				a Cambium model. Watering and care reminders are
				scheduled entirely on your device; no notification content or push token is sent to a
				server.
			</p>
		</section>

		<section>
			<h2>How information is used</h2>
			<p>
				We use this information to identify plants, provide visible-health and care guidance,
				operate purchases, synchronize the account Garden for signed-in users unless they disable it, enforce usage limits, respond to support requests, and
				protect the service. When you choose to share product usage, we also use it to understand
				getting started, returning to the app, and plan-limit or upgrade experiences.
			</p>
		</section>

		<section>
			<h2>Service providers</h2>
			<p>
				Cambium relies on Cloudflare for CambiumRelay, usage counters, and aggregate website store-click counts; OpenAI for image-based
				plant analysis; Apple for iOS distribution and payment processing; Google for Android
				distribution and payment processing; Google Firebase for optional accounts and account-based
				Firestore/Storage Garden sync; and RevenueCat for purchase entitlement
				management. Cambium sends OpenAI a hashed safety identifier rather than its installation
				UUID and requests that API responses are not stored. These
				providers process information only as needed to provide their services and under their own
				applicable terms and privacy policies.
			</p>
		</section>

		<section>
			<h2>Retention and deletion</h2>
			<p>
				Local Garden data remains on your device until you delete it or uninstall the app. If
				Garden sync is enabled, synchronized data remains in Firebase until you delete the Garden
				everywhere or delete your Cambium account. CambiumRelay keeps monthly counters associated
				with a random installation identifier only as long as needed to enforce the free tier.
			</p>
			<p>
				Optional linked usage records are retained for 60 days. Turning usage sharing off in Settings
				stops collection immediately and requests deletion of those linked records. If the request
				cannot be delivered while offline, Cambium retries when the app next has connectivity.
				Identifier-free daily summaries are retained for 400 days. Separately, the AI service keeps
				identifier-free model-call, token-total, and technical-outcome accounting for up to 400 days
				to measure operating costs and reconcile provider billing. This accounting is not joined
				to optional product usage identities.
			</p>
			<p>
				You can delete a Cambium account in Settings after confirming your identity. This removes
				the Firebase authentication account and Cambium's RevenueCat customer record and clears its
				cached entitlement status, synchronized Garden records, and synchronized Garden photos.
				Account deletion does not cancel or erase a purchase record held
				by Apple or Google Play. See our <a href="/delete-account">data deletion instructions</a>. Support messages
				remain in our support mailbox as needed to respond and maintain ordinary business records.
			</p>
		</section>

		<section>
			<h2>Your choices</h2>
			<ul>
				<li>Use scanning and local Garden storage without an account.</li>
				<li>Sign in with Apple, Google, or a passwordless email link and link providers with your consent.</li>
				<li>Turn account Garden sync off or back on, and choose whether to add an existing guest Garden.</li>
				<li>Remove an account Garden from one device or delete its synchronized copy everywhere.</li>
				<li>Delete your Cambium account from Settings.</li>
				<li>Export your Garden from Settings (Export my data on iPhone or Export Garden on Android).</li>
				<li>Delete local Garden data or reset the usage identity from Settings.</li>
				<li>Choose whether to share product usage in Settings; turning it off requests deletion of linked usage history.</li>
				<li>Disable notification permission in your device settings.</li>
				<li
				>Manage or cancel a subscription through Settings → Manage subscription on iPhone or Manage purchase on Android, or directly
				in the App Store or Google Play account used to buy it.</li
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
				<a href="mailto:hello@launchdoor.studio">hello@launchdoor.studio</a>, or see our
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
