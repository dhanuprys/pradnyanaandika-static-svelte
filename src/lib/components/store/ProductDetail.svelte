<script lang="ts">
	import type { Product } from '$cms';
	import {
		ArrowLeft,
		Star,
		X,
		ArrowRight,
		Minus,
		Plus,
		ShieldCheck,
		CheckCircle2,
		ShoppingBag,
		MessageCircle,
		Download
	} from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import ProductCard from '$lib/components/ui/ProductCard.svelte';
	import { cart } from '$lib/stores/cart.svelte';
	import { toast } from 'svelte-sonner';

	let {
		product,
		relatedProducts = []
	}: {
		product: Product;
		relatedProducts?: Product[];
	} = $props();

	let activeImageIndex = $state(0);
	let isLightboxOpen = $state(false);
	let quantity = $state(1);

	const formattedPrice = $derived(
		new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: product.currency,
			maximumFractionDigits: 0
		}).format(product.price * quantity)
	);

	const unitPrice = $derived(
		new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency: product.currency,
			maximumFractionDigits: 0
		}).format(product.price)
	);

	const whatsappUrl = $derived.by(() => {
		const text = encodeURIComponent(
			`Halo Andika, saya berminat untuk membeli produk "${product.name}" (${formattedPrice}). Mohon info prosedur pembayarannya.`
		);
		return `https://wa.me/6281338005074?text=${text}`;
	});

	function addToCart() {
		cart.add(
			{
				id: product.id,
				name: product.name,
				price: product.price,
				image: product.images[0]
			},
			quantity
		);
		toast.success('Berhasil ditambahkan', {
			description: `${quantity} ${product.name} telah ditambahkan ke keranjang.`
		});
	}
</script>

<div class="bg-white py-8 text-slate-800">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Top Breadcrumb -->
		<nav class="mb-8 flex items-center gap-2 text-xs text-slate-500">
			<a href={resolve('/store')} class="inline-flex items-center gap-1 hover:text-blue-600"
				><ArrowLeft class="h-3 w-3" /> Kembali ke Katalog</a
			>
			<span class="mx-2 h-3 border-l border-gray-300"></span>
			<a href={resolve('/')} class="hover:text-blue-600">Beranda</a>
			<span>/</span>
			<a href={resolve('/store')} class="hover:text-blue-600">Store</a>
			<span>/</span>
			<span class="max-w-[200px] truncate font-medium text-slate-900 sm:max-w-xs"
				>{product.name}</span
			>
		</nav>

		<!-- Main Product Hero Section -->
		<div class="mb-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
			<!-- Left: Images Gallery (Vertical Thumbnails + Main Image) -->
			<div class="flex h-auto flex-col gap-4 sm:h-[500px] sm:flex-row lg:col-span-7">
				<!-- Vertical Thumbnails -->
				{#if product.images.length > 1}
					<div
						class="no-scrollbar order-2 flex w-full shrink-0 gap-3 overflow-y-auto sm:order-1 sm:w-20 sm:flex-col"
					>
						{#each product.images as image, i (i)}
							<button
								onclick={() => (activeImageIndex = i)}
								class="relative aspect-square w-16 shrink-0 overflow-hidden rounded-xl border-2 transition-all sm:w-full
                                {activeImageIndex === i
									? 'border-blue-600 ring-2 ring-blue-500/20'
									: 'border-transparent opacity-70 hover:border-gray-200 hover:opacity-100'}"
							>
								<img src={image} alt="" class="h-full w-full object-cover" />
							</button>
						{/each}
					</div>
				{/if}

				<!-- Main Image -->
				<div
					class="relative order-1 h-full w-full overflow-hidden rounded-[2rem] border border-gray-100 bg-gray-50 sm:order-2"
				>
					<button
						onclick={() => (isLightboxOpen = true)}
						class="h-full w-full cursor-zoom-in focus:outline-none"
					>
						<img
							src={product.images[activeImageIndex]}
							alt={product.name}
							class="h-full w-full object-cover sm:object-contain"
						/>
					</button>
					<!-- Badges -->
					{#if product.images.length > 1}
						<span
							class="absolute right-4 bottom-4 z-10 rounded-full bg-slate-900/40 px-3 py-1 text-xs font-semibold text-white backdrop-blur-md"
						>
							{activeImageIndex + 1}/{product.images.length}
						</span>
					{/if}
				</div>
			</div>

			<!-- Right: Product Info -->
			<div class="flex flex-col py-2 lg:col-span-5">
				<!-- Title -->
				<h1 class="mb-2 text-3xl font-bold text-slate-900">
					{product.name}
				</h1>

				<!-- Ratings -->
				<div class="mb-5 flex items-center gap-2 text-sm">
					{#if product.rating && product.reviewsCount}
						<div class="flex items-center gap-0.5 text-slate-900">
							{#each [0, 1, 2, 3, 4] as i (i)}
								<Star
									class="h-3.5 w-3.5 {i < Math.floor(product.rating)
										? 'fill-current'
										: 'text-gray-300'}"
								/>
							{/each}
						</div>
						<span class="font-bold text-slate-900">{product.rating.toFixed(2)}</span>
						<span class="text-slate-500">({product.reviewsCount})</span>
						<span class="mx-1 text-slate-300">•</span>
					{/if}
					<span class="text-slate-500">Digital Product</span>
				</div>

				<!-- Pricing -->
				<div class="mb-8 flex flex-col gap-1">
					<div class="flex items-center gap-3">
						<span class="text-4xl font-extrabold text-slate-900">{unitPrice}</span>
						{#if product.originalPrice}
							<span class="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-bold text-blue-700">
								-{Math.round((1 - product.price / product.originalPrice) * 100)}%
							</span>
							<span class="text-sm text-slate-400 line-through">
								{new Intl.NumberFormat('id-ID', {
									style: 'currency',
									currency: product.currency,
									maximumFractionDigits: 0
								}).format(product.originalPrice)}
							</span>
						{/if}
					</div>
				</div>

				<!-- Format / Category -->
				<div class="mb-6">
					<div class="mb-2 text-sm text-slate-500">
						Kategori: <span class="font-semibold text-slate-900 uppercase">{product.category}</span>
					</div>
				</div>

				<!-- Quantity -->
				<div class="mb-8">
					<div class="mb-2 text-sm text-slate-500">
						Jumlah: <span class="font-semibold text-slate-900">{quantity}</span>
					</div>
					<div class="flex w-[120px] items-center rounded-full border border-gray-200 p-1">
						<button
							onclick={() => (quantity = Math.max(1, quantity - 1))}
							aria-label="Kurangi jumlah"
							class="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 active:scale-90"
						>
							<Minus class="h-4 w-4" />
						</button>
						<div class="flex-1 text-center text-sm font-semibold text-slate-900">
							{quantity < 10 ? `0${quantity}` : quantity}
						</div>
						<button
							onclick={() => quantity++}
							aria-label="Tambah jumlah"
							class="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 active:scale-90"
						>
							<Plus class="h-4 w-4" />
						</button>
					</div>
				</div>

				<!-- Delivery Info -->
				<div class="mb-8 border-t border-gray-100 pt-6">
					<div
						class="flex items-center justify-between rounded-2xl border border-gray-200 bg-white px-4 py-3"
					>
						<span class="text-sm text-slate-500">
							Akses Berkas: <span class="font-bold text-slate-900">Unduhan Instan Langsung</span>
						</span>
						<Download class="h-4 w-4 text-blue-600" />
					</div>
				</div>
			</div>
		</div>

		<!-- Action Bar -->
		<div
			class="mb-12 flex flex-col items-stretch justify-between gap-5 rounded-3xl border border-slate-200/80 bg-white p-5 shadow-xs sm:flex-row sm:items-center sm:p-6"
		>
			<div class="flex flex-wrap items-center justify-between gap-4 sm:justify-start">
				<div class="text-sm font-medium text-slate-500">
					Total Investasi: <span class="ml-2 text-xl font-extrabold text-slate-900 sm:text-2xl"
						>{formattedPrice}</span
					>
				</div>
				<div class="flex items-center gap-2">
					<span
						class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 uppercase"
						>{product.category}</span
					>
					<span
						class="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600"
						>Jumlah: {quantity}</span
					>
				</div>
			</div>

			<div class="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
				<button
					onclick={addToCart}
					class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-2.5 text-sm font-bold text-slate-800 transition-all hover:bg-slate-50 active:scale-95"
				>
					<ShoppingBag class="h-4 w-4 text-slate-600" />
					Tambah ke Keranjang
				</button>
				<a
					href={whatsappUrl}
					target="_blank"
					rel="noopener noreferrer external"
					class="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-blue-600 px-8 py-2.5 text-sm font-bold text-white shadow-md transition-all hover:bg-blue-700 active:scale-95"
				>
					<MessageCircle class="h-4 w-4" />
					Beli Sekarang (WhatsApp)
				</a>
			</div>
		</div>

		<!-- Two columns bottom area: Item Details + Seller Info -->
		<div class="mb-16 grid grid-cols-1 gap-8 lg:grid-cols-12">
			<!-- Item Details -->
			<div class="flex flex-col gap-6 lg:col-span-8">
				<div
					class="rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] sm:p-8"
				>
					<h2 class="mb-6 text-xl font-bold text-slate-900">Spesifikasi Produk</h2>

					<div class="grid grid-cols-1 gap-x-8 gap-y-4 text-sm sm:grid-cols-2">
						<div class="flex items-start">
							<span class="w-28 text-slate-500">Kategori:</span>
							<span class="font-medium text-slate-900 capitalize">{product.category}</span>
						</div>
						<div class="flex items-start">
							<span class="w-28 text-slate-500">Ketersediaan:</span>
							<span class="font-medium text-slate-900">{product.stock} unit</span>
						</div>

						{#if product.specifications}
							{#if product.specifications.fileFormat}
								<div class="flex items-start">
									<span class="w-28 text-slate-500">Format Berkas:</span>
									<span class="font-medium text-slate-900"
										>{product.specifications.fileFormat.join(', ')}</span
									>
								</div>
							{/if}
							{#if product.specifications.fileSize}
								<div class="flex items-start">
									<span class="w-28 text-slate-500">Ukuran:</span>
									<span class="font-medium text-slate-900">{product.specifications.fileSize}</span>
								</div>
							{/if}
							{#if product.specifications.pageCount}
								<div class="flex items-start">
									<span class="w-28 text-slate-500">Jumlah Halaman:</span>
									<span class="font-medium text-slate-900"
										>{product.specifications.pageCount} Halaman</span
									>
								</div>
							{/if}
							{#if product.specifications.duration}
								<div class="flex items-start">
									<span class="w-28 text-slate-500">Durasi:</span>
									<span class="font-medium text-slate-900">{product.specifications.duration}</span>
								</div>
							{/if}
							{#if product.specifications.language}
								<div class="flex items-start">
									<span class="w-28 text-slate-500">Bahasa:</span>
									<span class="font-medium text-slate-900">{product.specifications.language}</span>
								</div>
							{/if}
						{/if}
					</div>

					<div class="mt-8 border-t border-gray-100 pt-6">
						<div class="prose max-w-none text-sm text-slate-600 prose-slate">
							{product.description}
						</div>
					</div>
				</div>
			</div>

			<!-- Seller Info & Guarantees -->
			<div class="flex flex-col gap-6 lg:col-span-4">
				<!-- Jaminan & Keaslian Materi -->
				<div
					class="rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]"
				>
					<div class="mb-3 flex items-center gap-2 text-emerald-700">
						<ShieldCheck class="h-5 w-5 shrink-0" />
						<h3 class="text-xs font-bold tracking-wider uppercase">Jaminan Mutu Akademik</h3>
					</div>
					<ul class="space-y-2.5 text-xs leading-relaxed text-slate-600">
						<li class="flex items-start gap-2">
							<CheckCircle2 class="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
							<span>Materi disusun langsung oleh akademisi berpengalaman publikasi Scopus.</span>
						</li>
						<li class="flex items-start gap-2">
							<CheckCircle2 class="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
							<span>Akses berkas digital seumur hidup tanpa biaya langganan berulang.</span>
						</li>
						<li class="flex items-start gap-2">
							<CheckCircle2 class="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
							<span>Tersedia panduan implementasi praktis dan dukungan komunikasi langsung.</span>
						</li>
					</ul>
				</div>

				<!-- Profil Penulis -->
				<div
					class="rounded-3xl border border-gray-100 bg-white p-6 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)]"
				>
					<div class="mb-4 flex items-center justify-between">
						<h3 class="text-sm font-bold text-slate-900">Tentang Penulis</h3>
						<span class="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-semibold text-blue-700"
							>Terverifikasi</span
						>
					</div>

					<div class="flex items-center gap-3">
						<div class="h-12 w-12 overflow-hidden rounded-full bg-slate-100">
							<img
								src="/images/andika.png"
								alt="I Ketut Andika Pradnyana"
								class="h-full w-full object-cover object-top"
							/>
						</div>
						<div>
							<div class="text-sm font-bold text-slate-900">I Ketut Andika Pradnyana</div>
							<div class="text-xs text-slate-500">Dosen & Peneliti Pendidikan (S.Pd., M.Pd.)</div>
						</div>
					</div>
				</div>
			</div>
		</div>

		<!-- Related Products Section -->
		{#if relatedProducts.length > 0}
			<section class="mb-12">
				<div class="mb-6 flex items-center justify-between">
					<h2 class="text-2xl font-bold text-slate-900">Produk Serupa</h2>
					<a
						href={resolve('/store')}
						class="flex items-center gap-1 text-sm font-semibold text-blue-600 underline underline-offset-4 hover:text-blue-700"
					>
						Lihat Semua <ArrowRight class="h-4 w-4" />
					</a>
				</div>

				<div class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
					{#each relatedProducts.slice(0, 4) as item (item.id)}
						<ProductCard
							category={item.category}
							image={item.images[0]}
							title={item.name}
							description={item.shortDescription}
							price={new Intl.NumberFormat('id-ID', {
								style: 'currency',
								currency: item.currency,
								maximumFractionDigits: 0
							}).format(item.price)}
							rating={item.rating}
							reviews={item.reviewsCount}
							href={resolve(`/store/${item.id}`)}
						/>
					{/each}
				</div>
			</section>
		{/if}
	</div>
</div>

<!-- Fullscreen Lightbox Zoom Modal -->
{#if isLightboxOpen}
	<div
		class="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-md"
	>
		<button
			onclick={() => (isLightboxOpen = false)}
			class="absolute top-6 right-6 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
			aria-label="Tutup Pratinjau"
		>
			<X class="h-6 w-6" />
		</button>

		<div class="relative max-h-[85vh] max-w-4xl overflow-hidden rounded-3xl">
			<img
				src={product.images[activeImageIndex]}
				alt={product.name}
				class="max-h-[80vh] w-auto rounded-2xl object-contain"
			/>
			{#if product.imageCaptions && product.imageCaptions[activeImageIndex]}
				<div
					class="mt-3 rounded-xl bg-white/10 px-4 py-2 text-center text-xs text-slate-200 backdrop-blur-xs"
				>
					{product.imageCaptions[activeImageIndex]}
				</div>
			{/if}
		</div>
	</div>
{/if}
