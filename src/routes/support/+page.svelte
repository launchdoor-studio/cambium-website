<script lang="ts">
	import Seo from '$lib/components/Seo.svelte';

	const faqs = [
		{
			q: 'Do I need an account to use Cambium?',
			a: 'No. On iPhone, version 1.3.7 and later have no accounts or sign-in. The current Android app still offers optional sign-in, and you need it there to buy Plus.'
		},
		{
			q: "What's included in the free plan?",
			a: "On iOS and Android: 3 identifications, 2 diagnoses and 3 recovery re-checks per UTC month; 1 active Recovery Loop; up to 3 saved plants; toxicity warnings; and watering reminders."
		},
		{
			q: 'What does Cambium Plus unlock?',
			a: 'On iPhone, unlimited scans, health checks, recovery re-checks, saved plants and Recovery Loops. After 30 scans or 8 health checks in a month, Cambium may use a simpler AI model, which can be less accurate, and daily limits of 100 scans and 30 health checks prevent abuse. In the U.S. it is $34.99 a year, with a seven-day trial for eligible new subscribers, or $4.99 a month. Android plans can differ for now; Google Play shows what each one costs and the app shows what it includes before you buy.'
		},
		{
			q: 'How does plant identification actually work?',
			a: 'Each photo is sent to CambiumRelay, our server, which uses image analysis from Anthropic or OpenAI to suggest an identification or assess visible health. Cambium does not identify plants locally on your device.'
		},
		{
			q: 'Is my data used to train AI models?',
			a: 'Cambium does not use your photos to train a model or sell your personal information. Submitted photos are processed by Anthropic or OpenAI under their API data terms, as explained in our Privacy Policy.'
		},
		{
			q: 'Does Cambium use ads or trackers?',
			a: "Cambium has no advertising SDKs, third-party analytics SDKs or crash-reporting SDKs. Optional first-party usage measurement requires your permission on updated app versions. Turn usage sharing off in Settings to stop collection and request deletion of linked usage history. Website analytics are described separately in our Privacy Policy."
		},
		{
			q: 'How do I cancel my subscription?',
			a: "On iPhone, use Settings → Manage subscription or your App Store account. On Android, use Settings → Manage purchase or Google Play → Payments & subscriptions → Subscriptions. Cancel through the store account used to buy it. Deleting the app or your data does not cancel billing."
		},
		{
			q: 'How do I restore a purchase on a new device?',
			a: 'Use Settings → Restore purchases with the same Apple Account or Google account you used to buy it. Purchases stay with the store they were bought from, so an iPhone purchase does not unlock Android. If access is missing, contact support before buying again.'
		},
		{
			q: 'How do I export my data?',
			a: "Use Settings → Export my data on iPhone or Settings → Export Garden on Android. Review the generated file before sharing it."
		},
		{
			q: 'What happened to Garden sync?',
			a: "iPhone version 1.3.7 removed sign-in and sync. Plants already on your iPhone move into its Garden when you update. The current Android app still offers sync. If plants you synced are missing, email us from the address you signed in with."
		},
		{
			q: 'How do I delete my data?',
			a: 'On iPhone, use Settings → Delete Garden from this iPhone. If you ever signed in, email us from that address and we will delete the account and its synced Garden. On Android, Settings → Account has the same controls. Deletion does not cancel App Store or Google Play billing.'
		},
		{
			q: "The camera won't open, or the photo picker isn't working.",
			a: 'For camera trouble, check Camera permission for Cambium in your device settings. The system photo picker does not require full Photo Library permission. If picking a photo still fails, restart the app and try another image.'
		},
		{
			q: "Watering reminders aren't showing up.",
			a: "Reminders are scheduled locally on both platforms and require notification permission. Check Cambium’s notification permissions and your device’s Focus, Do Not Disturb and battery settings."
		},
		{
			q: 'A scan or diagnosis failed, or took too long.',
			a: "This is usually a network hiccup or a temporary issue reaching our analysis service. Check your connection and try again. If it keeps happening, contact support with your app version so we can look into it."
		},
		{
			q: "I hit a monthly limit but I'm subscribed to Cambium Plus.",
			a: 'Plus has no monthly limit on iPhone version 1.3.7 and later; only a high daily limit, which resets at midnight UTC. Update the app, then try Settings → Restore purchases. If it still happens, contact support.'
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
	description="Get help with Cambium subscriptions, scans, diagnoses, notifications, and your Garden."
	path="/support"
	{jsonLd}
/>

<article class="support">
	<div class="container prose">
		<p class="eyebrow">Help</p>
		<h1>Support</h1>
		<p class="lede">
			Answers to common questions below. Can't find what you need? Email us directly.
			Settings → Contact support prepares an email with your app version and platform.
		</p>

		<a class="contact" href="mailto:hello@launchdoor.studio?subject=Cambium%20Support">
			Email hello@launchdoor.studio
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
