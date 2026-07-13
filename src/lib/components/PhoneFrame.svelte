<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
		class?: string;
	}

	let { children, class: className = '' }: Props = $props();
</script>

<div class="phone {className}" aria-hidden="true">
	<div class="bezel">
		<div class="notch"></div>
		<div class="screen">
			{@render children()}
		</div>
	</div>
</div>

<style>
	.phone {
		width: min(100%, 280px);
		margin-inline: auto;
		filter: drop-shadow(0 24px 48px color-mix(in srgb, var(--text-primary) 12%, transparent));
	}

	.bezel {
		background: #1a1c16;
		border-radius: 36px;
		padding: 10px;
		border: 1px solid color-mix(in srgb, var(--text-primary) 18%, transparent);
	}

	.screen {
		position: relative;
		background: var(--bg-primary);
		border-radius: 28px;
		overflow: hidden;
		aspect-ratio: 9 / 19.5;
		min-height: 520px;
	}

	.notch {
		position: absolute;
		top: 18px;
		left: 50%;
		transform: translateX(-50%);
		width: 90px;
		height: 22px;
		background: #1a1c16;
		border-radius: 20px;
		z-index: 2;
	}
</style>
