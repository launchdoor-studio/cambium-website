<script lang="ts">
	// The current App Store and Google Play screenshots, so visitors see the real app before
	// they reach a store. Sources: cambium/appstore-screenshots/v3/6.9 and
	// cambium/playstore-assets/v3/en-US, resized to 560 px WebP.
	type Shot = { src: string; alt: string };
	type Platform = 'ios' | 'android';

	const sets: Record<Platform, { label: string; width: number; height: number; shots: Shot[] }> = {
		ios: {
			label: 'iPhone',
			width: 560,
			height: 1217,
			shots: [
				{ src: '01-ai-plant-identifier', alt: 'AI plant identifier: a Monstera identified as Swiss Cheese Plant with a 96% match.' },
				{ src: '02-spot-problems-early', alt: 'A visible-health result for a tomato leaf: 62 out of 100, needs attention, possible early blight.' },
				{ src: '03-see-your-plant-recover', alt: 'A Recovery Loop comparing before and after photos of a tomato plant.' },
				{ src: '04-know-what-to-do', alt: 'A step-by-step treatment plan: remove affected leaves, keep foliage dry, re-check new growth.' },
				{ src: '05-your-garden-synced', alt: 'The Garden with saved plants and their health scores, synced across devices.' }
			]
		},
		android: {
			label: 'Android',
			width: 560,
			height: 996,
			shots: [
				{ src: '01-ai-plant-identifier', alt: 'AI plant identifier on Android: a Monstera identified as Swiss Cheese Plant with a 96% match.' },
				{ src: '02-understand-visible-problems', alt: 'A visible-health score of 62 out of 100 with the likely cause of the leaf spots.' },
				{ src: '03-track-visible-recovery', alt: 'Before and after photos of a tomato plant in an active Recovery Loop.' },
				{ src: '04-follow-clear-care-steps', alt: 'A clear treatment plan with step-by-step care instructions.' },
				{ src: '05-know-if-its-safe-for-pets', alt: 'Toxicity guidance: reported unsafe for people and pets, mild to moderate.' },
				{ src: '06-never-miss-a-watering', alt: 'The Garden on Android with a Watering check reminder notification.' }
			]
		}
	};

	let platform = $state<Platform>('ios');
	const current = $derived(sets[platform]);
</script>

<div class="gallery">
	<div class="tabs" role="tablist" aria-label="Choose a platform">
		{#each Object.entries(sets) as [key, set]}
			<button
				type="button"
				role="tab"
				id="shots-tab-{key}"
				aria-selected={platform === key}
				aria-controls="shots-panel"
				class:active={platform === key}
				onclick={() => (platform = key as Platform)}
			>
				{set.label}
			</button>
		{/each}
	</div>

	<div id="shots-panel" role="tabpanel" aria-labelledby="shots-tab-{platform}">
	<ul class="strip">
		{#each current.shots as shot (platform + shot.src)}
			<li>
				<img
					src="/images/screenshots/{platform}/{shot.src}.webp"
					alt={shot.alt}
					width={current.width}
					height={current.height}
					loading="lazy"
					decoding="async"
				/>
			</li>
		{/each}
	</ul>
	</div>
</div>

<style>
	.gallery {
		display: grid;
		gap: 1.5rem;
	}

	.tabs {
		display: inline-flex;
		justify-self: start;
		gap: 0.25rem;
		padding: 0.25rem;
		background: var(--bg-secondary);
		border: 1px solid var(--border-hairline);
		border-radius: var(--radius-pill);
	}

	.tabs button {
		padding: 0.5rem 1.1rem;
		border: 0;
		border-radius: var(--radius-pill);
		background: transparent;
		color: var(--text-secondary);
		font: 600 0.92rem/1 var(--font-sans);
		cursor: pointer;
		transition: background var(--duration) var(--ease-out), color var(--duration) var(--ease-out);
	}

	.tabs button.active {
		background: var(--accent-primary);
		color: var(--accent-on-primary);
		box-shadow: var(--shadow-xs);
	}

	.tabs button:focus-visible {
		outline: 2px solid var(--accent-gold);
		outline-offset: 2px;
	}

	.strip {
		display: flex;
		gap: 1rem;
		margin: 0;
		padding: 0.25rem 0 1rem;
		list-style: none;
		overflow-x: auto;
		scroll-snap-type: x mandatory;
		scrollbar-width: thin;
	}

	.strip li {
		flex: 0 0 auto;
		scroll-snap-align: start;
	}

	.strip img {
		display: block;
		height: 30rem;
		width: auto;
		border-radius: var(--radius-lg);
		box-shadow: var(--shadow-md);
		background: var(--accent-soft);
	}

	@media (max-width: 760px) {
		.strip img {
			height: 24rem;
		}
	}
</style>
