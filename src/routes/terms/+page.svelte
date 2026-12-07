<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';
	const updated = 'December 7, 2026';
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
				A Cambium account is optional for free use on iOS and Android; new purchases require sign-in. Existing App Store purchases can still be restored without an account.
				Signing in turns on sync for the account Garden and stores a synchronized copy
				under your Firebase account for use on supported iOS and Android devices. Guest Garden data
				remains on the device until you choose to add it. You can turn sync off, export, remove the
				account Garden from one device, or delete it everywhere
				from Settings. Guest Garden data stays local until you choose to add it to the account.
				Removing the app can also remove local data,
				subject to your device backup settings.
			</p>
		</section>

		<section>
			<h2>Purchases</h2>
			<p>
				Purchases are processed by Apple on iOS and Google Play on Android under the applicable store terms. An annual subscription renews automatically unless canceled through your store
				account before renewal. A Founder's Lifetime purchase is a one-time, non-consumable
				purchase that unlocks the Cambium Plus functionality offered with that product; it does
				not promise every future product or service. Plus includes unlimited Garden storage, history and Recovery Loops. Allowance plans include 30 identifications and 8 shared health analyses per UTC month; diagnoses and recovery re-checks share that allowance. Earlier unlimited plans retain unlimited AI access. The app shows the benefits of the product before purchase. Prices and any trial terms are shown by the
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
