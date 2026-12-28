<script lang="ts">
	import type { ProductCategory } from '$cms';

	let { title, category = 'modul' }: { title: string; category?: ProductCategory } = $props();

	const tiles: Record<ProductCategory, { colors: string; format: string }> = {
		modul: { colors: 'bg-ink text-white', format: 'Modul' },
		template: { colors: 'bg-blue-pale text-ink', format: 'Template' },
		video: { colors: 'bg-blue text-white', format: 'Video' },
		webinar: { colors: 'bg-mist text-ink', format: 'Webinar' },
		media: { colors: 'bg-ink-soft text-white', format: 'Media' }
	};

	const tile = $derived(tiles[category]);
	// "E-Modul: Panduan ..." repeats the format already shown on the tile
	const shortTitle = $derived(title.replace(/^[^:]+:\s*/, ''));
</script>

<!-- Decorative: the surrounding link carries the full product name -->
<span class="@container block" aria-hidden="true">
	<span
		class="flex aspect-square flex-col justify-end rounded-xl p-3 @min-[11rem]:aspect-[4/5] @min-[11rem]:justify-between @min-[11rem]:p-[8cqw] {tile.colors}"
	>
		<span
			class="hidden text-[11.5cqw] leading-[1.08] font-medium tracking-[-0.03em] text-balance @min-[11rem]:block"
		>
			{shortTitle}
		</span>
		<span class="text-sm tracking-normal @min-[11rem]:text-base">{tile.format}</span>
	</span>
</span>
