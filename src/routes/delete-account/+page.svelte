<svelte:head>
	<title>Delete your Cambium account</title>
	<meta name="description" content="Delete a Cambium account and its cloud-synced data." />
</svelte:head>

<article class="legal">
	<div class="container prose">
		<p class="eyebrow">Account controls</p>
		<h1>Delete your Cambium account</h1>
		<p class="lede">
			Deleting an account permanently removes the account and its cloud-synced Garden, scan,
			diagnosis, care, and stored-photo data.
		</p>

		<section>
			<h2>Delete from the app</h2>
			<ol>
				<li>Open Cambium and select <strong>Profile</strong>.</li>
				<li>Confirm that you are signed in to the account you want to delete.</li>
				<li>Select <strong>Delete account</strong> and confirm the warning.</li>
			</ol>
			<p>The cloud account and its synced records are deleted immediately.</p>
		</section>

		<section>
			<h2>Request deletion without the app</h2>
			<p>
				Email us from the address associated with your Cambium account. We may ask you to verify
				the account before completing the request.
			</p>
			<a class="request" href="mailto:hello@getcambiumapp.com?subject=Cambium%20account%20deletion%20request">
				Request account deletion
			</a>
		</section>

		<section>
			<h2>Important details</h2>
			<ul>
				<li>Deletion cannot be undone.</li>
				<li>Records stored only on a device may remain until you delete them or uninstall Cambium.</li>
				<li>Deleting Cambium does not cancel an Apple or Google subscription. Cancel it separately in your store account.</li>
				<li>Purchase records retained by Apple or Google are governed by their policies.</li>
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
	ol, ul { padding-left: 1.3rem; display: grid; gap: 0.55rem; }
	li strong { color: var(--text-primary); }
	a { color: var(--accent-primary); }
	.request { display: inline-flex; margin-top: 0.75rem; padding: 0.85rem 1.1rem; border-radius: 999px; color: white; background: var(--accent-primary); font-weight: 700; text-decoration: none; }
	.back { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--border-hairline); }
	.back a { font-weight: 600; text-decoration: none; }
</style>
