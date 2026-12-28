<script lang="ts">
	import { Star } from '@lucide/svelte';
	import type { ProductCategory } from '$cms';
	import BookCover from '$lib/components/store/BookCover.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import { cart } from '$lib/stores/cart.svelte';
	import { toast } from 'svelte-sonner';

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

<article class="grid grid-cols-[8rem_minmax(0,1fr)] gap-x-5 sm:flex sm:flex-col {className}">
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<a {href} tabindex="-1" aria-hidden="true" class="row-span-3 block sm:mb-5">
		<BookCover {title} {category} />
	</a>
	<h3 class="text-xl leading-snug font-semibold">
		<a {href} class="underline-offset-4 hover:text-cloth hover:underline">{title}</a>
	</h3>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
	<p class="mt-2 text-base leading-relaxed text-ink-soft">{description}</p>

	<div class="pt-4 sm:mt-auto">
		{#if rating && reviews}
			<div class="mb-2 flex items-center gap-1 text-sm text-ink-soft">
				<div class="flex text-cloth">
					{#each [0, 1, 2, 3, 4] as i (i)}
						<Star class="h-4 w-4 {i < Math.floor(rating) ? 'fill-current' : ''}" />
					{/each}
				</div>
				<span>({reviews})</span>
			</div>
		{/if}
		<p class="text-lg font-semibold">{price}</p>
		{#if id && numericPrice !== undefined}
			<Button
				variant="outline"
				class="mt-3 w-full"
				onclick={handleAddToCart}
				aria-label={`Tambah ${title} ke keranjang`}
			>
				Tambah ke keranjang
			</Button>
		{/if}
	</div>
</article>
