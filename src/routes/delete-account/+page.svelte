<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
</script>

<Seo
	title="Delete your Cambium account"
	description="Request deletion of a Cambium account and its cloud-synced data."
	path="/delete-account"
/>

<article class="legal">
	<div class="container prose">
		<p class="eyebrow">Account controls</p>
		<h1>Delete your Cambium account</h1>
		<p class="lede">
			Deleting an account permanently removes the account and its cloud-synced Garden, scan,
			diagnosis, care, and stored-photo data.
		</p>

		<section>
			<h2>Request deletion</h2>
			<p>
				Account deletion is currently handled as a request, not a self-serve in-app button. Email
				us from the address associated with your Cambium account and we'll take care of the rest.
				We may ask you to verify the account before completing the request.
			</p>
			<a class="request" href="mailto:aftaab@aftaab.dev?subject=Cambium%20account%20deletion%20request">
				Request account deletion
			</a>
			<p class="note">We aim to complete verified requests within 30 days.</p>
		</section>

		<section>
			<h2>What gets deleted</h2>
			<ul>
				<li>Your Cambium account and sign-in.</li>
				<li>Cloud-synced plants, scans, diagnoses, care profiles, and recovery data in our database.</li>
				<li>Scan photos stored in our private Supabase Storage bucket.</li>
			</ul>
		</section>

		<section>
			<h2>Important details</h2>
			<ul>
				<li>Deletion cannot be undone.</li>
				<li>Records stored only on a device are not touched by this request. Remove those by deleting the relevant plants in the app or uninstalling Cambium.</li>
				<li>Deleting your account does not cancel an Apple or Google subscription. Cancel it separately in your store account (Profile → Manage store subscription in the app, or directly in the App Store / Google Play).</li>
				<li>Purchase records retained by Apple or Google are governed by their own policies.</li>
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
	li strong { color: var(--text-primary); }
	a { color: var(--accent-primary); }
	.request { display: inline-flex; margin-top: 0.75rem; padding: 0.85rem 1.1rem; border-radius: 999px; color: white; background: var(--accent-primary); font-weight: 700; text-decoration: none; }
	.note { margin-top: 0.75rem; font-size: 0.875rem; }
	.back { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--border-hairline); }
	.back a { font-weight: 600; text-decoration: none; }
</style>
