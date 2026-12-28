<script lang="ts">
	import { ShoppingCart, Star, Check } from '@lucide/svelte';
	import { cart } from '$lib/stores/cart.svelte';
	import { toast } from 'svelte-sonner';

	let {
		id,
		image,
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
		title: string;
		description: string;
		price: string;
		numericPrice?: number;
		rating?: number;
		reviews?: number;
		href?: string;
		class?: string;
	} = $props();

	let isAdded = $state(false);

	function handleAddToCart(e: MouseEvent) {
		if (id && numericPrice !== undefined) {
			e.preventDefault();
			e.stopPropagation();
			cart.add({
				id,
				name: title,
				price: numericPrice,
				image
			});
			isAdded = true;
			toast.success('Berhasil ditambahkan', {
				description: `${title} telah ditambahkan ke keranjang.`
			});
			setTimeout(() => {
				isAdded = false;
			}, 1800);
		}
	}
</script>

<div
	class="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg {className}"
>
	<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
	<a {href} class="block aspect-4/3 w-full overflow-hidden bg-slate-50">
		<img
			src={image}
			alt={title}
			class="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
		/>
	</a>
	<div class="flex flex-1 flex-col p-5">
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a {href} class="mb-1.5 transition-colors hover:text-blue-600">
			<h3 class="line-clamp-2 text-sm font-bold text-slate-900 sm:text-base">{title}</h3>
		</a>
		<p class="mb-4 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">{description}</p>

		<div class="mt-auto flex items-end justify-between border-t border-slate-100 pt-3">
			<div>
				<div class="font-display text-base font-extrabold text-blue-700 sm:text-lg">{price}</div>
				{#if rating && reviews}
					<div class="mt-0.5 flex items-center gap-1">
						<div class="flex text-amber-500">
							{#each [0, 1, 2, 3, 4] as i (i)}
								<Star class="h-3 w-3 {i < Math.floor(rating) ? 'fill-current' : 'text-gray-300'}" />
							{/each}
						</div>
						<span class="text-xs text-slate-500">({reviews})</span>
					</div>
				{/if}
			</div>

			{#if id && numericPrice !== undefined}
				<button
					onclick={handleAddToCart}
					aria-label={`Tambah ${title} ke keranjang`}
					class="inline-flex h-9 w-9 items-center justify-center rounded-xl transition-all active:scale-90
					{isAdded
						? 'bg-emerald-600 text-white shadow-md'
						: 'bg-blue-600 text-white hover:bg-blue-700 shadow-xs'}"
				>
					{#if isAdded}
						<Check class="h-4 w-4" />
					{:else}
						<ShoppingCart class="h-4 w-4" />
					{/if}
				</button>
			{:else}
				<a
					{href}
					rel="external"
					aria-label={`Beli ${title}`}
					class="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-xs transition-all hover:bg-blue-700 active:scale-95"
				>
					<ShoppingCart class="h-4 w-4" />
				</a>
			{/if}
		</div>
	</div>
</div>
