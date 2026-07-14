<script lang="ts">
	interface Props {
		score?: number;
		size?: number;
		label?: string;
	}

	let { score = 86, size = 120, label = 'Health' }: Props = $props();

	const stroke = 8;
	const radius = $derived((size - stroke) / 2);
	const circumference = $derived(2 * Math.PI * radius);
	const progress = $derived(Math.min(100, Math.max(0, score)) / 100);
	const offset = $derived(circumference * (1 - progress));

	const band = $derived(
		score >= 80 ? 'thriving' : score >= 50 ? 'stable' : 'struggling'
	);
	const bandLabel = $derived(
		score >= 80 ? 'Thriving' : score >= 50 ? 'Stable' : 'Needs care'
	);
</script>

<div class="ring" style="--size: {size}px; --band: var(--health-{band})">
	<svg width={size} height={size} viewBox="0 0 {size} {size}" aria-hidden="true">
		<circle
			class="track"
			cx={size / 2}
			cy={size / 2}
			r={radius}
			fill="none"
			stroke-width={stroke}
		/>
		<circle
			class="progress"
			cx={size / 2}
			cy={size / 2}
			r={radius}
			fill="none"
			stroke-width={stroke}
			stroke-dasharray={circumference}
			stroke-dashoffset={offset}
			stroke-linecap="round"
			transform="rotate(-90 {size / 2} {size / 2})"
		/>
	</svg>
	<div class="center">
		<span class="score">{score}</span>
		<span class="label">{label}</span>
	</div>
	<span class="sr-only">{bandLabel}: health score {score} out of 100</span>
</div>

<style>
	.ring {
		position: relative;
		width: var(--size);
		height: var(--size);
		flex-shrink: 0;
	}

	.track {
		stroke: var(--border-hairline);
	}

	.progress {
		stroke: var(--band);
		transition: stroke-dashoffset var(--duration-slow) var(--ease-out);
	}

	.center {
		position: absolute;
		inset: 0;
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		gap: 0.1rem;
	}

	.score {
		font-size: calc(var(--size) * 0.28);
		font-weight: 700;
		letter-spacing: -0.03em;
		line-height: 1;
		color: var(--band);
		font-variant-numeric: tabular-nums;
	}

	.label {
		font-size: calc(var(--size) * 0.1);
		font-weight: 600;
		color: var(--text-secondary);
		text-transform: uppercase;
		letter-spacing: 0.04em;
	}
</style>
