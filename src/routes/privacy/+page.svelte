<script lang="ts">
	const updated = 'July 17, 2026';
</script>

<svelte:head>
	<title>Privacy Policy | Cambium</title>
	<meta
		name="description"
		content="How Cambium handles plant photos, account information, purchases, and Garden data."
	/>
</svelte:head>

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
				and enables private cross-device synchronization.
			</p>
		</section>

		<section>
			<h2>Information we process</h2>
			<ul>
				<li>
					<strong>Plant photos and scan results:</strong> photos selected for identification or
					diagnosis are sent through CambiumRelay to OpenAI to produce a result. CambiumRelay does
					not intentionally retain the submitted image after completing the request.
				</li>
				<li>
					<strong>Garden data:</strong> plant names, care information, photos, diagnoses, and saved
					scan history are stored on your device. If you sign in, this information is also stored
					in Cambium's private Supabase database and Storage bucket so it can sync across devices.
				</li>
				<li>
					<strong>Account information:</strong> when you use Apple or Google sign-in, we receive an
					account identifier and available profile information, such as your email address. Supabase
					Auth manages the account session.
				</li>
				<li>
					<strong>Usage information:</strong> a randomly generated installation identifier and
					monthly scan and diagnosis counts are used to enforce free-plan limits and prevent abuse.
				</li>
				<li>
					<strong>Purchase information:</strong> Apple or Google processes payment details. Cambium
					uses RevenueCat to receive product and entitlement information needed to unlock paid
					features; neither Cambium nor RevenueCat receives your full card or bank details.
				</li>
				<li>
					<strong>Support messages:</strong> if you contact support, we receive the information you
					choose to include, along with basic app version and platform diagnostics.
				</li>
			</ul>
		</section>

		<section>
			<h2>How information is used</h2>
			<p>
				We use this information to identify plants, provide diagnoses and care guidance, save and
				sync your Garden, operate purchases, enforce usage limits, respond to support requests,
				and protect the service. Cambium does not sell personal information or use advertising
				SDKs. We do not use your photos to train a Cambium model.
			</p>
		</section>

		<section>
			<h2>Service providers</h2>
			<p>
				Cambium relies on Supabase for authentication, database, and private photo storage;
				Cloudflare for CambiumRelay and usage counters; OpenAI for image-based plant analysis;
				RevenueCat for purchase entitlement management; and Apple or Google for sign-in,
				distribution, and payment processing. These providers process
				information only as needed to provide their services and under their own applicable terms.
			</p>
		</section>

		<section>
			<h2>Retention and deletion</h2>
			<p>
				Local Garden data remains on your device until you delete the relevant plant data, clear
				the app's storage, or uninstall the app. Synced Garden data remains in Supabase while your
				account is active. Deleting your Cambium account from Profile permanently removes the
				account and its cloud-synced records. Local records on a device may remain until you remove
				them or uninstall the app.
			</p>
			<p>
				If you cannot access the app, use our <a href="/delete-account">account deletion page</a>
				to request deletion.
			</p>
		</section>

		<section>
			<h2>Your choices</h2>
			<ul>
				<li>Use scanning and local Garden storage without signing in.</li>
				<li>Export your local data from Profile.</li>
				<li>Disable notification permission in your device settings.</li>
				<li>Sign out or delete your account from Profile.</li>
				<li>Manage or cancel a subscription through your App Store or Google Play account.</li>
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
				<a href="mailto:hello@getcambiumapp.com">hello@getcambiumapp.com</a>.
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
