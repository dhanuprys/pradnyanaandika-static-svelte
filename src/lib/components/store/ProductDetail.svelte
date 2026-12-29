<script lang="ts">
	import { Minus, Plus } from '@lucide/svelte';
	import { toast } from 'svelte-sonner';
	import { resolve } from '$app/paths';
	import { PRODUCT_CATEGORY_LABELS, type Product } from '$cms';
	import { SITE_CONFIG } from '$cms/site';
	import ProductTile from '$lib/components/store/ProductTile.svelte';
	import BackLink from '$lib/components/ui/BackLink.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import ContactPanel from '$lib/components/ui/ContactPanel.svelte';
	import ProductCard from '$lib/components/ui/ProductCard.svelte';
	import { formatPrice } from '$lib/format';
	import { cart } from '$lib/stores/cart.svelte';
	import { intro, reveal } from '$lib/motion';

	let { product, relatedProducts = [] }: { product: Product; relatedProducts?: Product[] } =
		$props();

	let quantity = $state(1);

	const total = $derived(formatPrice(product.price * quantity, product.currency));

	const whatsappUrl = $derived(
		`${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(
			`Halo Andika, saya berminat untuk membeli produk "${product.name}" (${quantity}x, total ${total}). Mohon info prosedur pembayarannya.`
		)}`
	);

	const details = $derived(
		[
			{ label: 'Kategori', value: PRODUCT_CATEGORY_LABELS[product.category] },
			{ label: 'Format', value: product.specifications?.fileFormat?.join(', ') },
			{ label: 'Durasi', value: product.specifications?.duration },
			{
				label: 'Jumlah halaman',
				value: product.specifications?.pageCount && `${product.specifications.pageCount} halaman`
			},
			{ label: 'Ukuran berkas', value: product.specifications?.fileSize },
			{ label: 'Bahasa', value: product.specifications?.language }
		].filter((detail) => detail.value)
	);

	function addToCart() {
		cart.add(
			{ id: product.id, name: product.name, price: product.price, image: product.images[0] },
			quantity
		);
		toast.success('Berhasil ditambahkan', {
			description: `${quantity} ${product.name} telah ditambahkan ke keranjang.`
		});
	}

	const stepperClass =
		'flex h-12 w-12 items-center justify-center transition-colors hover:text-blue disabled:opacity-40';
</script>

<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
	<BackLink href={resolve('/store')}>Semua produk</BackLink>

	<div
		{@attach intro}
		data-motion
		data-hero
		class="grid gap-10 pt-12 lg:grid-cols-2 lg:gap-16 lg:pt-14"
	>
		<!-- The tile shows the name in large type, so it serves as the page heading -->
		<h1 class="lg:sticky lg:top-28 lg:self-start">
			<span class="sr-only">{product.name}</span>
			<ProductTile title={product.name} category={product.category} />
		</h1>

		<div>
			<p class="text-xl leading-relaxed sm:text-2xl">{product.shortDescription}</p>

			<p class="mt-8 flex flex-wrap items-baseline gap-x-4">
				<span class="text-4xl font-medium tracking-tight">
					{formatPrice(product.price, product.currency)}
				</span>
				{#if product.originalPrice}
					<s class="text-xl text-ink-soft">
						<span class="sr-only">Harga sebelumnya</span>
						{formatPrice(product.originalPrice, product.currency)}
					</s>
				{/if}
			</p>

			<div class="mt-8 flex items-center gap-5">
				<span id="label-jumlah">Jumlah</span>
				<div
					role="group"
					aria-labelledby="label-jumlah"
					class="flex items-center rounded-lg bg-mist"
				>
					<button
						type="button"
						onclick={() => quantity--}
						disabled={quantity === 1}
						aria-label="Kurangi jumlah"
						class={stepperClass}
					>
						<Minus class="h-5 w-5" />
					</button>
					<span class="min-w-8 text-center font-medium tabular-nums" aria-live="polite">
						{quantity}
					</span>
					<button
						type="button"
						onclick={() => quantity++}
						aria-label="Tambah jumlah"
						class={stepperClass}
					>
						<Plus class="h-5 w-5" />
					</button>
				</div>
				{#if quantity > 1}
					<span class="text-ink-soft">Total {total}</span>
				{/if}
			</div>

			<div class="mt-6 flex flex-col gap-3 sm:flex-row">
				<Button
					href={whatsappUrl}
					target="_blank"
					rel="noopener noreferrer external"
					class="sm:flex-1"
				>
					Beli lewat WhatsApp
				</Button>
				<Button variant="secondary" onclick={addToCart} class="sm:flex-1">
					Tambah ke keranjang
				</Button>
			</div>

			<h2 class="mt-16 text-2xl font-medium sm:text-3xl">Tentang produk ini</h2>
			<p class="mt-4 leading-relaxed whitespace-pre-line text-ink-soft">
				{product.description.replace(/\s*\n\s*/g, '\n\n')}
			</p>

			<h2 class="mt-14 text-2xl font-medium sm:text-3xl">Yang Anda dapatkan</h2>
			<ul class="mt-5 border-t border-rule">
				{#each product.features as feature (feature)}
					<li class="border-b border-rule py-4">{feature}</li>
				{/each}
			</ul>

			<h2 class="mt-14 text-2xl font-medium sm:text-3xl">Detail</h2>
			<dl class="mt-5 border-t border-rule">
				{#each details as detail (detail.label)}
					<div class="grid grid-cols-[9rem_minmax(0,1fr)] gap-4 border-b border-rule py-4">
						<dt class="text-ink-soft">{detail.label}</dt>
						<dd>{detail.value}</dd>
					</div>
				{/each}
			</dl>
		</div>
	</div>

	{#if relatedProducts.length > 0}
		<section class="pt-24 lg:pt-32">
			<h2
				{@attach reveal}
				data-motion
				class="mb-10 text-4xl leading-tight font-medium tracking-[-0.03em] sm:text-5xl"
			>
				Produk lainnya
			</h2>
			<div class="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
				{#each relatedProducts as item (item.id)}
					<ProductCard
						id={item.id}
						category={item.category}
						image={item.images[0]}
						title={item.name}
						description={item.shortDescription}
						price={formatPrice(item.price, item.currency)}
						numericPrice={item.price}
						rating={item.rating}
						reviews={item.reviewsCount}
						href={resolve(`/store/${item.id}`)}
					/>
				{/each}
			</div>
		</section>
	{/if}

	<ContactPanel title="Ada pertanyaan sebelum membeli?" label="Tanya Andika" />
</div>
