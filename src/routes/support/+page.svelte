<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';

	const faqs = [
		{
			q: 'Do I need an account to use Cambium?',
			a: 'No account is needed for free use on either platform. On iPhone, existing App Store purchases work without signing in, while new purchases require sign-in. Signing in also syncs an account Garden across supported Apple devices. The current Android app has a local Garden and does not offer account sync or purchases.'
		},
		{
			q: "What's included in the free plan?",
			a: 'On iPhone: 3 identifications, 2 full diagnoses, and 3 recovery re-checks per month; 1 active recovery plan; up to 3 saved plants; toxicity warnings; and watering reminders. On Android: 3 identifications per month, basic care and toxicity information, and a local Garden. Health checks and Recovery Loops are currently iPhone features.'
		},
		{
			q: 'What does Cambium Plus unlock?',
			a: "On iPhone, Cambium Plus includes unlimited identifications, health checks, saved plants, history, and Recovery Loops. Annual is $24.99/year in the U.S. with a 7-day trial for eligible new subscribers. Founder's Lifetime is $49.99 once in the U.S. and is available through December 31, 2026. Locally adjusted App Store pricing is available in India, Brazil, Indonesia, and Mexico; the App Store shows your final local price before purchase. Plus purchases are not yet available in the current Android app."
		},
		{
			q: 'How does plant identification actually work?',
			a: "Each photo you submit is sent to CambiumRelay, our server, which uses OpenAI's image analysis to suggest a plant identification. On iPhone, you can separately request a visible-health check. Cambium does not identify plants locally on your device."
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
			a: 'On iPhone, open Cambium → Settings → Manage subscription, or manage it directly in your App Store account. The current Android app does not offer subscriptions.'
		},
		{
			q: 'How do I restore a purchase on a new device?',
			a: 'On iPhone, open Cambium → Settings → Restore purchases. The current Android app does not offer purchases.'
		},
		{
			q: 'How do I export my data?',
			a: 'On iPhone, open Cambium → Settings → Export my data to share a JSON file containing your plants, photos, care profiles, scans, diagnoses, treatment steps, and recovery history. Export is not yet available in the current Android app.'
		},
		{
			q: 'How does Garden sync work?',
			a: 'On iPhone, sign in on each supported Apple device to sync your account Garden. A guest Garden remains separate until you choose Add guest Garden to account. You can turn sync off in Settings. The current Android app saves its Garden locally and does not sync it.'
		},
		{
			q: 'How do I delete my data?',
			a: 'On iPhone, open Cambium → Settings → Account → Delete Cambium account and confirm your identity. Garden controls also let you remove an account Garden from one device or delete its synced copy. On Android, delete local Garden data in Settings. Deletion does not cancel an App Store subscription.'
		},
		{
			q: "The camera won't open, or the photo picker isn't working.",
			a: 'For camera trouble, check Camera permission for Cambium in your device settings. The system photo picker does not require full Photo Library permission. If picking a photo still fails, restart the app and try another image.'
		},
		{
			q: "Watering reminders aren't showing up.",
			a: "Watering reminders are currently available on iPhone. They are scheduled locally and depend on notification permission. Check Settings → Notifications → Cambium and your Focus settings."
		},
		{
			q: 'A scan or diagnosis failed, or took too long.',
			a: "This is usually a network hiccup or a temporary issue reaching our analysis service. Check your connection and try again. If it keeps happening, contact support with your app version so we can look into it."
		},
		{
			q: "I hit a monthly limit but I'm subscribed to Cambium Plus.",
			a: 'On iPhone, current Plus purchases include unlimited AI access. If your plan is not recognized, close and reopen Cambium, then try Settings → Restore purchases. If the limit still appears, contact support.'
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
			Answers to common questions below. Can't find what you need? Email us directly. On iPhone,
			Settings → Contact support prepares an email with your app version and platform.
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
