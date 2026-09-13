<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';

	const faqs = [
		{
			q: 'Do I need an account to use Cambium?',
			a: 'Not for free use or an existing store purchase. Sign-in is required before a new purchase so Plus can work across supported platforms. Signing in also turns on sync for your account Garden; guest plants stay on the device until you add them. You can turn sync off or export your Garden at any time.'
		},
		{
			q: "What's included in the free plan?",
			a: '3 identifications, 2 full diagnoses, and 3 recovery re-checks per month; 1 active recovery plan; up to 3 saved plants; toxicity warnings; and watering reminders. Enough to follow one plant through a full recovery before deciding whether to upgrade.'
		},
		{
			q: 'What does Cambium Plus unlock?',
			a: "Unlimited identification, diagnoses, saved plants, history, recovery plans, and guided re-checks. Annual is $24.99/year in the U.S. with a 7-day trial for eligible new subscribers. Founder's Lifetime is $99 once in the U.S. and is available through December 31, 2026. Your App Store or Google Play listing shows the current local price and eligibility before purchase."
		},
		{
			q: 'How does plant identification actually work?',
			a: "Every photo you scan is sent from the app to CambiumRelay, our server, which uses OpenAI's image analysis to identify the plant and assess its visible health. This happens for every scan — Cambium does not identify plants locally on your device."
		},
		{
			q: 'Is my data used to train AI models?',
			a: "No. Cambium does not use your photos to train any model, and we don't sell your personal information."
		},
		{
			q: 'Does Cambium use ads or trackers?',
			a: 'No. Cambium has no advertising SDKs and no third-party analytics or crash-reporting SDKs.'
		},
		{
			q: 'How do I cancel my subscription?',
			a: 'Open Cambium → Settings → Manage purchase. Cambium opens the subscription controls for the store that owns the purchase. You can also manage it directly in the App Store or Google Play.'
		},
		{
			q: 'How do I restore a purchase on a new device?',
			a: 'Open Cambium → Settings → Restore purchases.'
		},
		{
			q: 'How do I export my data?',
			a: 'Open Cambium → Settings → Export my data to share a JSON file containing your plants, photos, care profiles, scans, diagnoses, treatment steps, and recovery history.'
		},
		{
			q: 'How does Garden sync work?',
			a: 'Sign in on each supported iOS or Android device and your account Garden starts syncing automatically. A guest Garden remains separate until you choose Add guest Garden to account. You can turn sync off in Settings, and local editing continues when you are offline.'
		},
		{
			q: 'How do I delete my data?',
			a: 'To delete an account and synchronized data, open Cambium → Settings → Account → Delete Cambium account and confirm your identity. Garden controls also let you remove an account Garden from one device or delete it everywhere without deleting the account. Deletion does not cancel a store subscription.'
		},
		{
			q: "The camera won't open, or the photo picker isn't working.",
			a: 'Make sure Cambium has Camera and Photo Library permission in your device Settings → Cambium. If you denied permission at first launch, you need to enable it manually there.'
		},
		{
			q: "Watering reminders aren't showing up.",
			a: "Reminders are scheduled locally on your device and depend on your device's notification permission. Check Settings → Notifications → Cambium is allowed, and that Do Not Disturb or a Focus mode isn't silencing them."
		},
		{
			q: 'A scan or diagnosis failed, or took too long.',
			a: "This is usually a network hiccup or a temporary issue reaching our analysis service. Check your connection and try again. If it keeps happening, contact support with your app version so we can look into it."
		},
		{
			q: "I hit a monthly limit but I'm subscribed to Cambium Plus.",
			a: 'Force-quit and reopen Cambium so it can re-check your subscription status, then try Settings → Restore purchases. If the limit still shows, contact support.'
		}
	];

	const jsonLd = {
		'@context': 'https://schema.org',
		'@type': 'FAQPage',
		mainEntity: faqs.map((item) => ({
			'@type': 'Question',
			name: item.q,
			acceptedAnswer: { '@type': 'Answer', text: item.a }
		}))
	};
</script>

<Seo
	title="Support | Cambium"
	description="Get help with Cambium subscriptions, scans, diagnoses, notifications, and Garden sync."
	path="/support"
	{jsonLd}
/>

<article class="support">
	<div class="container prose">
		<p class="eyebrow">Help</p>
		<h1>Support</h1>
		<p class="lede">
			Answers to common questions below. Can't find what you need? Email us directly, or use
			Settings → Contact support in the app, which includes your app version and
			platform so we can help faster.
		</p>

		<a class="contact" href="mailto:support@getcambiumapp.com?subject=Cambium%20Support">
			Email support@getcambiumapp.com
		</a>

		<section class="faqs">
			{#each faqs as item}
				<details class="faq">
					<summary>{item.q}</summary>
					<p>{item.a}</p>
				</details>
			{/each}
		</section>

		<section class="links">
			<h2>More</h2>
			<ul>
				<li><a href="/privacy">Privacy Policy</a></li>
				<li><a href="/terms">Terms of Use</a></li>
				<li><a href="/delete-account">Delete your data</a></li>
			</ul>
		</section>

		<p class="back"><a href="/">← Back to Cambium</a></p>
	</div>
</article>

<style>
	.support { padding: 3.5rem 0 5rem; }
	.eyebrow { font-size: 0.8125rem; font-weight: 600; letter-spacing: 0.08em; text-transform: uppercase; color: var(--accent-primary); margin-bottom: 0.75rem; }
	.prose { max-width: 46rem; }
	h1 { font-size: clamp(2rem, 4vw, 2.75rem); color: var(--text-primary); }
	.lede { margin-top: 1rem; margin-bottom: 1.5rem; font-size: 1.12rem; color: var(--text-secondary); line-height: 1.65; max-width: 42rem; }

	.contact {
		display: inline-flex;
		margin-bottom: 2.75rem;
		padding: 0.85rem 1.1rem;
		border-radius: 999px;
		color: white;
		background: var(--accent-primary);
		font-weight: 700;
		text-decoration: none;
	}

	.faqs {
		display: grid;
		gap: 0.65rem;
		margin-bottom: 2.5rem;
	}

	.faq {
		padding: 1rem 1.15rem;
		background: var(--bg-elevated);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-md);
		box-shadow: var(--shadow-xs);
	}

	.faq summary {
		cursor: pointer;
		font-weight: 650;
		color: var(--text-primary);
		font-size: 1.02rem;
		list-style: none;
		display: flex;
		align-items: center;
		gap: 0.6rem;
	}

	.faq summary::-webkit-details-marker {
		display: none;
	}

	.faq summary::before {
		content: '+';
		flex: none;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 1.4rem;
		height: 1.4rem;
		border-radius: 50%;
		background: var(--accent-soft);
		color: var(--accent-primary);
		font-size: 1rem;
		font-weight: 700;
	}

	.faq[open] summary::before {
		content: '−';
	}

	.faq p {
		margin: 0.75rem 0 0 2rem;
		color: var(--text-secondary);
		font-size: 0.98rem;
		line-height: 1.6;
	}

	.links h2 { font-size: 1.2rem; margin-bottom: 0.75rem; color: var(--text-primary); }
	.links ul { padding-left: 1.2rem; display: grid; gap: 0.5rem; }
	.links a { color: var(--accent-primary); font-size: 1.02rem; }

	.back { margin-top: 3rem; padding-top: 1.5rem; border-top: 1px solid var(--border-hairline); }
	.back a { font-weight: 600; text-decoration: none; color: var(--accent-primary); }
</style>
