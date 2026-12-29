<script lang="ts">
	import { draw } from '$lib/motion';

	let { class: className = '' }: { class?: string } = $props();

	// Contour lines of a terraced hillside, closer together near the top
	const contours = Array.from({ length: 11 }, (_, i) => {
		const y = 40 + Math.pow(i / 10, 1.35) * 330;
		const swell = 70 - i * 4;
		return `M-10 ${y + swell} C 130 ${y + swell} 190 ${y - swell * 0.4} 320 ${y - swell * 0.2} S 500 ${y - swell} 620 ${y - swell * 1.1}`;
	});
</script>

<svg
	{@attach draw}
	data-motion
	viewBox="0 0 600 400"
	preserveAspectRatio="xMaxYMid slice"
	fill="none"
	stroke="currentColor"
	stroke-linecap="round"
	aria-hidden="true"
	class={className}
>
	{#each contours as contour, i (contour)}
		<path d={contour} stroke-width="1.25" opacity={0.35 + i * 0.05} />
		<!-- Seedlings along every other terrace -->
		{#if i % 2 === 1}
			<path
				d={contour}
				stroke-width={4 + i * 0.5}
				stroke-dasharray="0 {13 + i * 2}"
				transform="translate(0 {-5 - i * 0.4})"
			/>
		{/if}
	{/each}
</svg>
