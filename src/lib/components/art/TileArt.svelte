<script lang="ts">
	import { draw } from '$lib/motion';
	import type { ProductCategory } from '$cms';

	let { category, class: className = '' }: { category: ProductCategory; class?: string } = $props();

	// A play symbol sown in rows, one grain more per row towards the middle
	const playRows = [1, 3, 5, 7, 5, 3, 1];
</script>

<svg
	{@attach draw}
	data-motion
	viewBox="0 0 200 200"
	fill="none"
	stroke="currentColor"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class={className}
>
	{#if category === 'modul'}
		<!-- Stacked pages -->
		{#each [0, 1, 2, 3] as sheet (sheet)}
			<rect
				x={100 - sheet * 28}
				y={36 + sheet * 22}
				width="130"
				height="230"
				rx="5"
				class="fill-ink"
				stroke-opacity={0.4 + sheet * 0.2}
			/>
		{/each}
		<path d="M36 126 H124 M36 146 H108 M36 166 H118" />
	{:else if category === 'template'}
		<!-- A page layout waiting to be filled in -->
		<rect x="50" y="30" width="180" height="220" rx="6" />
		<path d="M72 60 H160" stroke-width="6" />
		<path d="M72 84 H200 M72 100 H200 M72 116 H200" opacity="0.6" />
		<rect x="72" y="138" width="60" height="44" rx="3" fill="currentColor" fill-opacity="0.18" />
		<path d="M146 142 H200 M146 158 H200 M146 174 H200" opacity="0.6" />
	{:else if category === 'video'}
		{#each playRows as count, row (row)}
			{#each { length: count }, i (i)}
				<ellipse
					cx={62 + i * 19}
					cy={48 + row * 19}
					rx="6.5"
					ry="4"
					fill="currentColor"
					stroke="none"
				/>
			{/each}
		{/each}
	{:else if category === 'webinar'}
		<!-- A voice spreading like ripples in a paddy -->
		{#each [22, 48, 74, 100, 126, 152] as radius, i (radius)}
			<circle cx="190" cy="190" r={radius} opacity={1 - i * 0.14} />
		{/each}
		<circle cx="190" cy="190" r="7" fill="currentColor" />
	{:else}
		<rect x="60" y="60" width="70" height="70" rx="6" />
		<circle cx="140" cy="130" r="38" />
	{/if}
</svg>
