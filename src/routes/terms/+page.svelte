<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	const updated = 'December 19, 2026';
</script>

<Seo
	title="Terms of Use | Cambium"
	description="Terms governing use of the Cambium plant-care application."
	path="/terms"
/>

<article class="legal">
	<div class="container prose">
		<p class="eyebrow">Legal</p>
		<h1>Terms of Use</h1>
		<p class="meta">Last updated: {updated}</p>

		<section>
			<h2>Using Cambium</h2>
			<p>
				Cambium is provided by Launchdoor Studio to help identify plants and organize plant-care
				information. By using Cambium, you agree to these terms and the
				<a href="/privacy">Privacy Policy</a>. You must use the service lawfully and must not
				attempt to disrupt, reverse engineer, overload, or misuse it.
			</p>
		</section>

		<section>
			<h2>Image-based results</h2>
			<p>
				Plant identifications, health scores, diagnoses, treatment suggestions, toxicity details,
				and recovery estimates are generated from images and may be incomplete or incorrect.
				Similar symptoms can have different causes. Cambium is informational and is not a
				substitute for advice from a qualified horticulturist, veterinarian, poison-control
				service, medical professional, or local pesticide authority. Follow product labels and
				local laws, and seek professional help when safety is uncertain.
			</p>
		</section>

		<section>
			<h2>Saved data</h2>
			<p>
				On iPhone, Cambium version 1.3.7 and later have no accounts: your Garden is stored on your
				device. Earlier iPhone versions and the current Android app offer optional sign-in, which
				stores a synchronized copy of your account Garden under your Firebase account. You can export
				or delete your Garden from Settings. Removing the app can also remove local data, subject to
				your device backup settings.
			</p>
		</section>

		<section>
			<h2>Purchases</h2>
			<p>
				Purchases are processed by Apple on iOS and Google Play on Android under the applicable store terms. Yearly and monthly
				subscriptions renew automatically unless canceled through your store account before renewal.
				A purchase belongs to the store account used to buy it. Founder's Lifetime was a one-time
				purchase that is being withdrawn from sale; existing purchases keep the Cambium Plus
				functionality offered with them, which does not promise every future product or service.
				The app shows what a plan includes before you buy it. Where a plan is described as unlimited,
				fair use applies: after 30 identifications or 8 health checks in a UTC month Cambium may use a
				simpler AI model, which can be less accurate, and daily limits of 100 identifications and 30
				health checks prevent abuse. Prices and any trial terms are shown by the
				store before confirmation. Refunds are handled under the applicable store policy.
				Deleting a Cambium account does not cancel, refund, or erase an App Store or Google Play purchase. Store
				billing must be managed separately through the applicable store account.
			</p>
		</section>

		<section>
			<h2>Availability and changes</h2>
			<p>
				We may improve, replace, suspend, or discontinue parts of Cambium. Online analysis
				requires a compatible supported device, network access, and third-party services. We
				do not guarantee uninterrupted availability or that every plant can be identified.
			</p>
		</section>

		<section>
			<h2>Disclaimer and liability</h2>
			<p>
				To the extent permitted by law, Cambium is provided “as is” and without warranties of
				accuracy, fitness, or uninterrupted operation. Launchdoor Studio is not liable for indirect or
				consequential loss resulting from reliance on an image-based result. Nothing in these
				terms excludes rights or remedies that cannot legally be excluded.
			</p>
		</section>

		<section>
			<h2>Platform terms and contact</h2>
			<p>
				When downloaded through Apple, Apple's
				<a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standard EULA</a>
				also applies. Questions about these terms can be sent to
				<a href="mailto:hello@launchdoor.studio">hello@launchdoor.studio</a>.
			</p>
		</section>

		<p class="back"><a href="/">← Back to Cambium</a></p>
	</div>
</article>

<style>
	.legal { padding: 3.5rem 0 5rem; }
	.eyebrow { font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-primary); margin-bottom: 0.75rem; }
	.prose { max-width: 46rem; }
	h1 { font-size: clamp(2rem, 4vw, 2.75rem); color: var(--text-primary); }
	.meta { margin-top: 0.75rem; margin-bottom: 2.5rem; color: var(--text-secondary); font-size: 0.9375rem; }
	section { margin-bottom: 2rem; }
	h2 { font-size: 1.2rem; margin-bottom: 0.75rem; color: var(--text-primary); }
	p { color: var(--text-secondary); font-size: 1.02rem; line-height: 1.65; }
	a { color: var(--accent-primary); }
	.back { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--border-hairline); }
	.back a { font-weight: 600; text-decoration: none; }
</style>
