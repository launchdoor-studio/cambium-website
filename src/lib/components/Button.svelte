<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';

	type Variant = 'primary' | 'secondary' | 'ghost';

	type Props = {
		variant?: Variant;
		storeIcon?: 'apple' | 'google-play';
		arrowDirection?: 'right' | 'down';
		href?: string;
		type?: HTMLButtonAttributes['type'];
		class?: string;
		children: Snippet;
	} & Omit<HTMLAnchorAttributes & HTMLButtonAttributes, 'class' | 'type' | 'children'>;

	let {
		variant = 'primary',
		storeIcon,
		arrowDirection = 'right',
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
			{#if storeIcon === 'apple'}
				<svg class="brand-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>
			{:else if storeIcon === 'google-play'}
				<svg class="brand-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>
			{:else}
				<span class="seed" aria-hidden="true"></span>
			{/if}
		{/if}
		<span class="label">{@render children()}</span>
		{#if variant !== 'ghost'}
			<span class="arrow" class:down={arrowDirection === 'down'} aria-hidden="true"></span>
		{/if}
	</a>
{:else}
	<button class="btn btn-{variant} {className}" {type} {...rest}>
		{#if variant !== 'ghost'}
			{#if storeIcon === 'apple'}
				<svg class="brand-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.152 6.896c-.948 0-2.415-1.078-3.96-1.04-2.04.027-3.91 1.183-4.961 3.014-2.117 3.675-.546 9.103 1.519 12.09 1.013 1.454 2.208 3.09 3.792 3.039 1.52-.065 2.09-.987 3.935-.987 1.831 0 2.35.987 3.96.948 1.637-.026 2.676-1.48 3.676-2.948 1.156-1.688 1.636-3.325 1.662-3.415-.039-.013-3.182-1.221-3.22-4.857-.026-3.04 2.48-4.494 2.597-4.559-1.429-2.09-3.623-2.324-4.39-2.376-2-.156-3.675 1.09-4.61 1.09zM15.53 3.83c.843-1.012 1.4-2.427 1.245-3.83-1.207.052-2.662.805-3.532 1.818-.78.896-1.454 2.338-1.273 3.714 1.338.104 2.715-.688 3.559-1.701"/></svg>
			{:else if storeIcon === 'google-play'}
				<svg class="brand-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22.018 13.298l-3.919 2.218-3.515-3.493 3.543-3.521 3.891 2.202a1.49 1.49 0 0 1 0 2.594zM1.337.924a1.486 1.486 0 0 0-.112.568v21.017c0 .217.045.419.124.6l11.155-11.087L1.337.924zm12.207 10.065l3.258-3.238L3.45.195a1.466 1.466 0 0 0-.946-.179l11.04 10.973zm0 2.067l-11 10.933c.298.036.612-.016.906-.183l13.324-7.54-3.23-3.21z"/></svg>
			{:else}
				<span class="seed" aria-hidden="true"></span>
			{/if}
		{/if}
		<span class="label">{@render children()}</span>
		{#if variant !== 'ghost'}
			<span class="arrow" class:down={arrowDirection === 'down'} aria-hidden="true"></span>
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

	.brand-icon {
		position: relative;
		z-index: 1;
		width: 1.3rem;
		height: 1.3rem;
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

	.arrow.down::before {
		transform: translate(-50%, -50%) rotate(135deg);
	}

	.btn:focus-visible {
		outline: 2px solid var(--accent-primary);
		outline-offset: 3px;
	}

	.btn:active {
		box-shadow: none;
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

	.btn-primary:hover {
		text-decoration: none;
		box-shadow:
			var(--shadow-inset),
			0 14px 32px color-mix(in srgb, var(--accent-primary) 28%, transparent),
			0 0 0 1px color-mix(in srgb, var(--accent-gold) 35%, transparent);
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
		opacity: 0;
		transition: opacity var(--duration) var(--ease-out);
	}

	.btn-ghost:hover::after {
		opacity: 1;
	}
</style>
