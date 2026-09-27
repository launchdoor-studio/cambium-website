<script lang="ts">
	let { symptom }: { symptom: string } = $props();
</script>

<div class="illustration" aria-hidden="true">
	<svg viewBox="0 0 480 340" xmlns="http://www.w3.org/2000/svg">
		<defs>
			<linearGradient id="leaf" x1="0" y1="0" x2="1" y2="1">
				<stop stop-color="#83a777" />
				<stop offset="1" stop-color="#477552" />
			</linearGradient>
			<linearGradient id="yellow" x1="0" y1="0" x2="1" y2="1">
				<stop stop-color="#f2d975" />
				<stop offset="1" stop-color="#d5aa3b" />
			</linearGradient>
		</defs>
		<circle cx="240" cy="166" r="128" fill="#e4eddf" />
		<path d="M230 294C212 232 207 185 214 121" fill="none" stroke="#345c40" stroke-width="12" stroke-linecap="round" />
		<path
			d="M217 220C122 209 100 149 137 96c45-57 132-51 170-61 19 62 30 148-33 178-19 9-38 10-57 7Z"
			fill={symptom === 'yellow-leaves' ? 'url(#yellow)' : 'url(#leaf)'}
			stroke="#345c40"
			stroke-width="5"
		/>
		<path d="M217 219c15-55 44-111 90-184" fill="none" stroke="#345c40" stroke-width="5" opacity=".65" />
		<path d="M201 182l-53-54M236 158l-58-80M252 126l43-42" fill="none" stroke="#345c40" stroke-width="3" opacity=".45" />
		{#if symptom === 'brown-leaf-tips'}
			<path d="M306 36c15 46 24 99 6 138-4-39-19-73-35-98Z" fill="#a7643c" opacity=".9" />
		{:else if symptom === 'leaf-spots'}
			<circle cx="197" cy="122" r="13" fill="#a76543" opacity=".82" />
			<circle cx="252" cy="92" r="10" fill="#a76543" opacity=".75" />
			<circle cx="274" cy="157" r="15" fill="#a76543" opacity=".75" />
		{:else if symptom === 'spider-mites'}
			<g fill="#f2dfab">
				<circle cx="174" cy="117" r="4" /><circle cx="201" cy="133" r="4" /><circle cx="225" cy="93" r="4" />
				<circle cx="259" cy="120" r="4" /><circle cx="280" cy="74" r="4" /><circle cx="244" cy="172" r="4" />
			</g>
			<path d="M145 103c35-20 69-27 117-30" fill="none" stroke="#f5eee0" stroke-width="2" opacity=".8" />
		{:else if symptom === 'drooping-leaves'}
			<path d="M210 220c-24 10-58 3-87-26" fill="none" stroke="#b8cda9" stroke-width="9" stroke-linecap="round" />
			<path d="M121 190c-26 10-39 36-40 61 36-2 59-16 66-45" fill="#669469" stroke="#345c40" stroke-width="4" />
		{:else if symptom === 'root-rot'}
			<path d="M228 295c-18 3-32 11-49 25m52-25c13 6 21 13 29 26" fill="none" stroke="#8d6844" stroke-width="7" stroke-linecap="round" />
		{:else if symptom === 'fungus-gnats'}
			<path d="M173 278h119l-16 48h-87Z" fill="#b98563" stroke="#80573e" stroke-width="4" />
			<g fill="#345c40" stroke="#345c40" stroke-width="2">
				<ellipse cx="349" cy="175" rx="4" ry="9" /><path d="m349 175-14-10m14 10 14-10m-14 14-9 6m9-6 9 6" />
				<ellipse cx="105" cy="229" rx="4" ry="9" /><path d="m105 229-14-10m14 10 14-10m-14 14-9 6m9-6 9 6" />
			</g>
		{:else if symptom === 'when-to-repot-houseplants'}
			<path d="M165 265h135l-18 61H183Z" fill="#b98563" stroke="#80573e" stroke-width="4" />
			<path d="M345 252h77l-13 74h-51Z" fill="none" stroke="#b98563" stroke-width="5" />
			<path d="M309 290h23m-8-8 8 8-8 8" fill="none" stroke="#345c40" stroke-width="4" stroke-linecap="round" />
		{:else if symptom === 'how-often-to-water-houseplants' || symptom === 'overwatering-vs-underwatering'}
			<path d="M352 165c-13 22-29 36-29 52a29 29 0 0 0 58 0c0-16-16-30-29-52Z" fill="#7da8ac" stroke="#4e7e82" stroke-width="4" />
			<path d="M340 217c0 7 4 11 9 13" fill="none" stroke="#e4efec" stroke-width="4" stroke-linecap="round" />
			{#if symptom === 'overwatering-vs-underwatering'}
				<path d="M100 265c-10 17-21 26-21 38a21 21 0 0 0 42 0c0-12-11-21-21-38Z" fill="none" stroke="#b98563" stroke-width="4" />
			{/if}
		{/if}
		<circle cx="375" cy="74" r="12" fill="#d5a23e" />
		<circle cx="102" cy="250" r="7" fill="#d5a23e" opacity=".6" />
	</svg>
	<p>Illustration • check the real plant before deciding on care</p>
</div>

<style>
	.illustration {
		padding: 1rem 1rem 0.55rem;
		border-radius: var(--radius-lg);
		background: linear-gradient(145deg, #f4f6ef, #e8eee4);
		border: 1px solid var(--border-soft);
	}

	svg {
		width: 100%;
		height: auto;
		max-height: 300px;
	}

	p {
		text-align: center;
		font-size: 0.75rem;
		color: var(--text-secondary);
	}
</style>
