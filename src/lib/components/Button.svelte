<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	type Variant = 'primary' | 'secondary' | 'ghost';

	type Props = {
		variant?: Variant;
		href?: string;
		type?: HTMLButtonAttributes['type'];
		class?: string;
		children: Snippet;
	} & Omit<HTMLAnchorAttributes & HTMLButtonAttributes, 'class' | 'type' | 'children'>;

	let {
		variant = 'primary',
		href,
		type = 'button',
		class: className = '',
		children,
		...rest
	}: Props = $props();
</script>

{#if href}
	<a class="btn btn-{variant} {className}" {href} {...rest}>
		{#if variant !== 'ghost'}
			<span class="seed" aria-hidden="true"></span>
		{/if}
		<span class="label">{@render children()}</span>
		{#if variant !== 'ghost'}
			<span class="arrow" aria-hidden="true"></span>
		{/if}
		{#if variant === 'primary'}
			<span class="shine" aria-hidden="true"></span>
		{/if}
	</a>
{:else}
	<button class="btn btn-{variant} {className}" {type} {...rest}>
		{#if variant !== 'ghost'}
			<span class="seed" aria-hidden="true"></span>
		{/if}
		<span class="label">{@render children()}</span>
		{#if variant !== 'ghost'}
			<span class="arrow" aria-hidden="true"></span>
		{/if}
		{#if variant === 'primary'}
			<span class="shine" aria-hidden="true"></span>
		{/if}
	</button>
{/if}

<style>
	.btn {
		position: relative;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.65rem;
		min-height: 3rem;
		padding: 0.78rem 1rem 0.78rem 0.9rem;
		border-radius: 10px;
		font-size: 0.9375rem;
		font-weight: 700;
		letter-spacing: 0;
		line-height: 1.2;
		text-decoration: none;
		border: 1px solid transparent;
		cursor: pointer;
		overflow: hidden;
		isolation: isolate;
		transition:
			transform var(--duration) var(--ease-spring),
			box-shadow var(--duration) var(--ease-out),
			background var(--duration) var(--ease-out),
			border-color var(--duration) var(--ease-out),
			color var(--duration) var(--ease-out);
		white-space: nowrap;
	}

	.seed {
		position: relative;
		z-index: 1;
		width: 0.55rem;
		height: 1.05rem;
		border-radius: 60% 40% 60% 40%;
		transform: rotate(35deg);
		flex: 0 0 auto;
	}

	.label {
		position: relative;
		z-index: 1;
	}

	.arrow {
		position: relative;
		z-index: 1;
		width: 1.45rem;
		height: 1.45rem;
		border-radius: 50%;
		flex: 0 0 auto;
		transition:
			transform var(--duration) var(--ease-out),
			background var(--duration) var(--ease-out);
	}

	.arrow::before {
		content: '';
		position: absolute;
		top: 50%;
		left: 47%;
		width: 0.46rem;
		height: 0.46rem;
		border-top: 2px solid currentColor;
		border-right: 2px solid currentColor;
		transform: translate(-50%, -50%) rotate(45deg);
	}

	.btn:focus-visible {
		outline: 2px solid var(--accent-primary);
		outline-offset: 3px;
	}

	.btn:active {
		transform: scale(0.975);
	}

	/* Primary: moss pill with soft depth + gold edge hint */
	.btn-primary {
		background: linear-gradient(180deg, #487a56 0%, var(--accent-primary) 55%, #335a3e 100%);
		color: var(--accent-on-primary);
		border-color: color-mix(in srgb, #1f3a28 25%, transparent);
		box-shadow:
			var(--shadow-inset),
			var(--shadow-moss),
			0 0 0 1px color-mix(in srgb, var(--accent-gold) 0%, transparent);
	}

	.btn-primary .seed {
		background: var(--accent-gold);
		box-shadow: 0 0 0 4px color-mix(in srgb, white 8%, transparent);
	}

	.btn-primary .arrow {
		color: var(--accent-on-primary);
		background: color-mix(in srgb, white 13%, transparent);
	}

	.btn-primary .shine {
		position: absolute;
		inset: 0;
		background: linear-gradient(
			115deg,
			transparent 30%,
			color-mix(in srgb, white 22%, transparent) 48%,
			transparent 62%
		);
		transform: translateX(-120%);
		transition: transform 0.65s var(--ease-out);
		pointer-events: none;
		z-index: 0;
	}

	.btn-primary:hover {
		text-decoration: none;
		transform: translateY(-1px);
		box-shadow:
			var(--shadow-inset),
			0 14px 32px color-mix(in srgb, var(--accent-primary) 28%, transparent),
			0 0 0 1px color-mix(in srgb, var(--accent-gold) 35%, transparent);
	}

	.btn-primary:hover .arrow,
	.btn-secondary:hover .arrow {
		transform: translateX(2px);
	}

	.btn-primary:hover .shine {
		transform: translateX(120%);
	}

	/* Secondary: paper chip with moss ink */
	.btn-secondary {
		background:
			linear-gradient(180deg, color-mix(in srgb, white 72%, var(--bg-secondary)), var(--bg-elevated));
		color: var(--accent-primary);
		border-color: var(--border-soft);
		box-shadow:
			var(--shadow-xs),
			inset 0 1px 0 color-mix(in srgb, white 75%, transparent);
	}

	.btn-secondary .seed {
		background: var(--accent-primary);
		opacity: 0.7;
	}

	.btn-secondary .arrow {
		background: var(--accent-soft);
		color: var(--accent-primary);
	}

	.btn-secondary:hover {
		text-decoration: none;
		transform: translateY(-1px);
		background: #fff;
		border-color: color-mix(in srgb, var(--accent-primary) 28%, var(--border-hairline));
		box-shadow: var(--shadow-sm);
	}

	/* Ghost: text action */
	.btn-ghost {
		background: transparent;
		color: var(--accent-primary);
		min-height: auto;
		padding: 0.45rem 0.15rem;
		border-radius: 0;
		box-shadow: none;
		overflow: visible;
	}

	.btn-ghost:hover {
		background: transparent;
		text-decoration: none;
		color: color-mix(in srgb, var(--accent-primary) 78%, var(--text-primary));
	}

	.btn-ghost::after {
		content: '';
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0.15rem;
		height: 2px;
		background: currentColor;
		transform: scaleX(0);
		transform-origin: left;
		transition: transform var(--duration) var(--ease-out);
	}

	.btn-ghost:hover::after {
		transform: scaleX(1);
	}
</style>
