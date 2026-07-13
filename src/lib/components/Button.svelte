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
		{@render children()}
	</a>
{:else}
	<button class="btn btn-{variant} {className}" {type} {...rest}>
		{@render children()}
	</button>
{/if}

<style>
	.btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.5rem;
		padding: 0.75rem 1.25rem;
		border-radius: var(--radius-md);
		font-size: 1rem;
		font-weight: 600;
		line-height: 1.25;
		text-decoration: none;
		border: none;
		cursor: pointer;
		transition:
			opacity var(--duration) var(--ease-out),
			transform var(--duration) var(--ease-out),
			background var(--duration) var(--ease-out);
		white-space: nowrap;
	}

	.btn:active {
		transform: scale(0.98);
	}

	.btn-primary {
		background: var(--accent-primary);
		color: var(--accent-on-primary);
	}

	.btn-primary:hover {
		opacity: 0.92;
		text-decoration: none;
	}

	.btn-secondary {
		background: var(--accent-soft);
		color: var(--accent-primary);
	}

	.btn-secondary:hover {
		opacity: 0.9;
		text-decoration: none;
	}

	.btn-ghost {
		background: transparent;
		color: var(--accent-primary);
		padding-inline: 0.75rem;
	}

	.btn-ghost:hover {
		background: var(--accent-soft);
		text-decoration: none;
	}
</style>
