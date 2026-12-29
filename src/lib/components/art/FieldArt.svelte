<script lang="ts" module>
	export type ResearchField = 'ai' | 'vr' | 'analytics' | 'media';
</script>

<script lang="ts">
	import { draw } from '$lib/motion';

	let { field, class: className = '' }: { field: ResearchField; class?: string } = $props();

	// Where each drawing starts, so they all line up with the text below
	const leftEdge: Record<ResearchField, number> = { ai: 43, vr: 17, analytics: 21, media: 31 };

	// Learners at different heights, rising together
	const stalks = [18, 27, 24, 40, 47, 58, 72];
</script>

<svg
	{@attach draw}
	data-motion
	viewBox="{leftEdge[field]} 0 200 120"
	fill="none"
	stroke-width="2"
	stroke-linecap="round"
	stroke-linejoin="round"
	aria-hidden="true"
	class="stroke-blue {className}"
>
	{#if field === 'ai'}
		<!-- A plant whose branches end in connected nodes -->
		<path
			d="M100 112 V62 M100 88 C 84 86 66 78 58 64 M100 78 C 118 76 134 70 144 54 M100 62 C 96 46 86 34 76 24 M100 62 C 106 46 112 34 122 18"
		/>
		<path
			d="M58 64 L76 24 L122 18 L144 54"
			class="stroke-ink"
			stroke-width="1"
			stroke-dasharray="1 5"
		/>
		<g class="fill-blue-pale">
			<circle cx="58" cy="64" r="8" /><circle cx="144" cy="54" r="8" />
			<circle cx="76" cy="24" r="8" /><circle cx="122" cy="18" r="8" />
		</g>
		<circle cx="100" cy="62" r="6" class="fill-blue" />
		<path d="M44 112 H156" class="stroke-ink" stroke-width="1.5" />
	{:else if field === 'vr'}
		<!-- A headset with a rice terrace inside -->
		<path d="M34 46 C 14 48 14 82 34 84 M166 46 C 186 48 186 82 166 84" class="stroke-ink" />
		<path
			d="M46 26 H154 A14 14 0 0 1 168 40 V88 A14 14 0 0 1 154 102 H126 C 114 102 112 86 100 86 C 88 86 86 102 74 102 H46 A14 14 0 0 1 32 88 V40 A14 14 0 0 1 46 26 Z"
			class="fill-blue-pale"
		/>
		<circle cx="132" cy="44" r="6" class="fill-blue" />
		<path
			d="M32 62 C 62 48 92 70 122 58 S 156 54 168 60 M32 76 C 58 64 82 82 108 72 S 150 68 168 74"
		/>
		<path d="M58 57 V46 M58 52 L51 46 M58 52 L65 46 M86 62 V51 M86 57 L79 51 M86 57 L93 51" />
	{:else if field === 'analytics'}
		<!-- A growth chart made of rice stalks -->
		<path
			d="M36 86 C 80 82 120 56 166 22"
			class="stroke-ink"
			stroke-width="1"
			stroke-dasharray="1 5"
		/>
		{#each stalks as height, i (i)}
			{@const x = 36 + i * 21}
			<path d="M{x} 112 V{112 - height}" />
			<ellipse
				cx={x}
				cy={106 - height}
				rx="4"
				ry="7"
				class={i > 3 ? 'fill-blue' : 'fill-blue-pale'}
			/>
		{/each}
		<path d="M22 112 H178" class="stroke-ink" stroke-width="1.5" />
	{:else}
		<!-- A seedling growing out of an open book -->
		<path
			d="M100 104 C 82 90 54 88 32 92 V58 C 54 54 82 56 100 70 C 118 56 146 54 168 58 V92 C 146 88 118 90 100 104 Z"
			class="fill-blue-pale"
		/>
		<path
			d="M46 68 C 58 66 72 68 84 73 M46 78 C 58 76 72 78 84 83 M154 68 C 142 66 128 68 116 73 M154 78 C 142 76 128 78 116 83"
			class="stroke-ink"
			stroke-width="1.25"
		/>
		<path d="M100 104 V28" />
		<path
			d="M100 52 C 88 50 76 40 72 26 C 88 28 98 38 100 52 Z M100 42 C 104 28 114 18 130 14 C 128 30 116 40 100 42 Z"
			class="fill-blue"
		/>
	{/if}
</svg>
