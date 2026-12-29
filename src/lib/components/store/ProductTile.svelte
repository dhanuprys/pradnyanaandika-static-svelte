<script lang="ts">
	import TileArt from '$lib/components/art/TileArt.svelte';
	import { PRODUCT_CATEGORY_LABELS, type ProductCategory } from '$cms';

	let { title, category = 'modul' }: { title: string; category?: ProductCategory } = $props();

	const colors: Record<ProductCategory, string> = {
		modul: 'bg-ink text-white',
		template: 'bg-blue-pale text-ink',
		video: 'bg-blue text-white',
		webinar: 'bg-mist text-ink',
		media: 'bg-ink-soft text-white'
	};

	const artColors: Record<ProductCategory, string> = {
		modul: 'text-blue-pale/70',
		template: 'text-blue',
		video: 'text-blue-pale',
		webinar: 'text-blue',
		media: 'text-white/70'
	};

	// "E-Modul: Panduan ..." repeats the format already shown on the tile
	const shortTitle = $derived(title.replace(/^[^:]+:\s*/, ''));
</script>

<!-- Decorative: the surrounding link carries the full product name -->
<span class="@container block" aria-hidden="true">
	<span
		class="relative flex aspect-square flex-col justify-end overflow-hidden rounded-xl p-3 @min-[11rem]:aspect-[4/5] @min-[11rem]:justify-between @min-[11rem]:p-[8cqw] {colors[
			category
		]}"
	>
		<TileArt
			{category}
			class="absolute top-0 right-0 w-3/5 @min-[11rem]:top-auto @min-[11rem]:bottom-0 @min-[11rem]:w-[68%] {artColors[
				category
			]}"
		/>
		<span
			class="relative hidden text-[11.5cqw] leading-[1.08] font-medium tracking-[-0.03em] text-balance @min-[11rem]:block"
		>
			{shortTitle}
		</span>
		<span class="relative text-sm tracking-normal @min-[11rem]:text-base"
			>{PRODUCT_CATEGORY_LABELS[category]}</span
		>
	</span>
</span>
