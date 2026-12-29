<script lang="ts">
	import { Star } from '@lucide/svelte';
	import type { ProductCategory } from '$cms';
	import ProductTile from '$lib/components/store/ProductTile.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { cart } from '$lib/stores/cart.svelte';
	import { toast } from 'svelte-sonner';
	import { reveal } from '$lib/motion';

	let {
		id,
		image,
		category,
		title,
		description,
		price,
		numericPrice,
		rating,
		reviews,
		href = '/',
		class: className = ''
	}: {
		id?: string;
		image: string;
		category?: ProductCategory;
		title: string;
		description: string;
		price: string;
		numericPrice?: number;
		rating?: number;
		reviews?: number;
		href?: string;
		class?: string;
	} = $props();

	function handleAddToCart() {
		if (!id || numericPrice === undefined) return;
		cart.add({ id, name: title, price: numericPrice, image });
		toast.success('Berhasil ditambahkan', {
			description: `${title} telah ditambahkan ke keranjang.`
		});
	}
</script>

<article
	{@attach reveal}
	data-motion
	class="grid grid-cols-[5rem_minmax(0,1fr)] gap-x-4 min-[22.5rem]:grid-cols-[6rem_minmax(0,1fr)] min-[22.5rem]:gap-x-5 sm:flex sm:flex-col {className}"
>
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<h3 class="row-span-3 sm:mb-4">
		<a {href} aria-label={title} class="block rounded-xl transition-opacity hover:opacity-85">
			<ProductTile {title} {category} />
		</a>
	</h3>
	<!-- Small phone tiles have no room for the name, so print it beside them -->
	<p class="text-xl leading-snug font-medium tracking-tight sm:hidden" aria-hidden="true">
		<a {href} tabindex="-1">{title}</a>
	</p>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
	<p class="mt-2 leading-relaxed text-ink-soft sm:mt-0">{description}</p>

	<div class="pt-4 sm:mt-auto">
		{#if rating && reviews}
			<div class="mb-2 flex items-center gap-1 text-sm text-ink-soft">
				<div class="flex text-ink">
					{#each [0, 1, 2, 3, 4] as i (i)}
						<Star class="h-4 w-4 {i < Math.floor(rating) ? 'fill-current' : ''}" />
					{/each}
				</div>
				<span>({reviews})</span>
			</div>
		{/if}
		<p class="text-lg font-medium">{price}</p>
		{#if id && numericPrice !== undefined}
			<Button
				variant="secondary"
				class="mt-3 w-full px-3!"
				onclick={handleAddToCart}
				aria-label={`Tambah ${title} ke keranjang`}
			>
				Tambah ke keranjang
			</Button>
		{/if}
	</div>
</article>
