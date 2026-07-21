<script lang="ts">
	import HealthRing from './HealthRing.svelte';
</script>

<div class="preview">
	<div class="status-bar">
		<span>9:41</span>
		<span class="icons">●●●</span>
	</div>

	<div class="header-row">
		<span class="chip">Example result</span>
	</div>

	<div class="photo">
		<div class="leaf-art"></div>
	</div>

	<div class="id-block">
		<h3>Monstera deliciosa</h3>
		<p class="scientific">Monstera deliciosa</p>
		<span class="confidence">94% confidence</span>
	</div>

	<div class="score-row">
		<HealthRing score={72} size={88} />
		<div class="score-meta">
			<span class="badge stable">Stable</span>
			<p>Mild stress on lower leaves: soil may be staying wet a little too long.</p>
		</div>
	</div>

	<div class="care">
		<div class="care-item">
			<span class="k">Light</span>
			<span class="v">Bright, indirect</span>
		</div>
		<div class="care-item">
			<span class="k">Water</span>
			<span class="v">Water when the top soil feels dry</span>
		</div>
		<div class="care-item toxicity">
			<span class="k">Pets</span>
			<span class="v">Toxic if chewed</span>
		</div>
	</div>

	<div class="cta">Start recovery plan</div>
</div>

<style>
	.preview {
		padding: 2.25rem 1rem 1.25rem;
		height: 100%;
		display: flex;
		flex-direction: column;
		gap: 0.85rem;
		background:
			radial-gradient(ellipse 80% 40% at 50% 0%, var(--accent-soft), transparent 70%),
			var(--bg-primary);
	}

	.status-bar {
		display: flex;
		justify-content: space-between;
		font-size: 0.7rem;
		font-weight: 600;
		color: var(--text-primary);
		padding-inline: 0.35rem;
	}

	.icons {
		letter-spacing: 0.15em;
		font-size: 0.55rem;
		opacity: 0.6;
	}

	.header-row {
		display: flex;
		justify-content: center;
	}

	.chip {
		font-size: 0.7rem;
		font-weight: 600;
		color: var(--accent-primary);
		background: var(--accent-soft);
		padding: 0.3rem 0.7rem;
		border-radius: var(--radius-pill);
	}

	.photo {
		border-radius: var(--radius-lg);
		overflow: hidden;
		aspect-ratio: 16 / 11;
		background: var(--bg-secondary);
		border: 1px solid var(--border-hairline);
	}

	.leaf-art {
		width: 100%;
		height: 100%;
		background:
			radial-gradient(circle at 30% 40%, #5a8f62 0%, transparent 45%),
			radial-gradient(circle at 70% 55%, #3f6b4a 0%, transparent 50%),
			radial-gradient(circle at 50% 80%, #7fa983 0%, transparent 40%),
			linear-gradient(160deg, #dce6d5, #c5d4bc 40%, #8fad90);
	}

	.id-block h3 {
		font-size: 1.15rem;
		font-weight: 700;
		color: var(--text-primary);
	}

	.scientific {
		margin-top: 0.15rem;
		font-family: var(--font-serif);
		font-style: italic;
		font-size: 0.9rem;
		color: var(--text-secondary);
	}

	.confidence {
		display: inline-block;
		margin-top: 0.35rem;
		font-size: 0.7rem;
		font-weight: 600;
		color: var(--text-secondary);
	}

	.score-row {
		display: flex;
		align-items: center;
		gap: 0.85rem;
		padding: 0.75rem;
		background: var(--bg-secondary);
		border-radius: var(--radius-lg);
		border: 1px solid var(--border-hairline);
	}

	.score-meta {
		flex: 1;
		min-width: 0;
	}

	.badge {
		display: inline-block;
		font-size: 0.65rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		padding: 0.2rem 0.5rem;
		border-radius: var(--radius-pill);
		margin-bottom: 0.35rem;
	}

	.badge.stable {
		background: color-mix(in srgb, var(--health-stable) 22%, transparent);
		color: var(--health-stable);
	}

	.score-meta p {
		font-size: 0.72rem;
		line-height: 1.4;
		color: var(--text-secondary);
	}

	.care {
		display: grid;
		gap: 0.4rem;
	}

	.care-item {
		display: flex;
		justify-content: space-between;
		gap: 0.5rem;
		font-size: 0.75rem;
		padding: 0.45rem 0.65rem;
		background: var(--bg-secondary);
		border-radius: var(--radius-sm);
		border: 1px solid var(--border-hairline);
	}

	.care-item .k {
		color: var(--text-secondary);
		font-weight: 500;
	}

	.care-item .v {
		color: var(--text-primary);
		font-weight: 600;
		text-align: right;
	}

	.care-item.toxicity .v {
		color: var(--health-struggling);
	}

	.cta {
		margin-top: auto;
		text-align: center;
		padding: 0.7rem;
		background: var(--accent-primary);
		color: var(--accent-on-primary);
		font-size: 0.8rem;
		font-weight: 600;
		border-radius: var(--radius-md);
	}
</style>
