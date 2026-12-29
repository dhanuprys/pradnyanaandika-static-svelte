<script lang="ts">
	import { resolve } from '$app/paths';
	import { PRODUCT_CATEGORY_LABELS } from '$cms';
	import { SITE_CONFIG } from '$cms/site';
	import SEO from '$lib/components/seo/SEO.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import ContactPanel from '$lib/components/ui/ContactPanel.svelte';
	import FilterBar from '$lib/components/ui/FilterBar.svelte';
	import PageIntro from '$lib/components/ui/PageIntro.svelte';
	import ProductCard from '$lib/components/ui/ProductCard.svelte';
	import SplitSection from '$lib/components/ui/SplitSection.svelte';
	import { formatPrice } from '$lib/format';
	import type { PageProps } from './$types';
	import { reveal } from '$lib/motion';

	let { data }: PageProps = $props();

	let category = $state('all');
	let query = $state('');
	let sortBy = $state<'name' | 'price-asc' | 'price-desc'>('name');

	// Only offer categories that contain something
	const filters = $derived([
		{ id: 'all', label: 'Semua' },
		...Object.entries(PRODUCT_CATEGORY_LABELS)
			.filter(([id]) => data.products.some((product) => product.category === id))
			.map(([id, label]) => ({ id, label }))
	]);

	const products = $derived.by(() => {
		const search = query.trim().toLowerCase();
		const matches = data.products.filter(
			(product) =>
				(category === 'all' || product.category === category) &&
				[product.name, product.shortDescription, ...(product.tags ?? [])].some((text) =>
					text.toLowerCase().includes(search)
				)
		);
		if (sortBy === 'price-asc') return matches.toSorted((a, b) => a.price - b.price);
		if (sortBy === 'price-desc') return matches.toSorted((a, b) => b.price - a.price);
		return matches;
	});

	function reset() {
		category = 'all';
		query = '';
	}

	const steps = [
		{
			title: 'Pilih produk',
			description: 'Masukkan modul, template, atau kursus yang Anda butuhkan ke keranjang.'
		},
		{
			title: 'Kirim pesanan lewat WhatsApp',
			description: 'Daftar produk dan totalnya sudah tertulis di pesan. Anda tinggal mengirimnya.'
		},
		{
			title: 'Bayar, lalu unduh',
			description:
				'Anda menerima instruksi pembayaran. Berkas dapat diunduh setelah transaksi berhasil.'
		}
	];
</script>

<SEO
	title="Academy Store - Modul, E-Book & Tools | I Ketut Andika Pradnyana"
	description="Toko resmi Andika Academy oleh I Ketut Andika Pradnyana. Modul pelatihan AI, e-book metodologi penelitian, template data analisis, & instrumen publikasi Scopus."
	canonical="{SITE_CONFIG.url}/store"
/>

<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
	<PageIntro
		title="Academy Store"
		lead="Modul, template, video, dan rekaman webinar untuk guru, dosen, mahasiswa, dan peneliti."
	/>

	<section class="pt-12 lg:pt-16" aria-label="Katalog produk">
		<div {@attach reveal} data-motion class="flex flex-wrap items-end justify-between gap-6">
			<FilterBar label="Saring kategori" options={filters} bind:value={category} />
			<div class="flex w-full flex-wrap gap-4 sm:w-auto">
				<label class="grow">
					<span class="mb-1.5 block font-medium">Cari produk</span>
					<input type="search" bind:value={query} class="field" />
				</label>
				<label class="grow">
					<span class="mb-1.5 block font-medium">Urutkan</span>
					<select bind:value={sortBy} class="field">
						<option value="name">Nama</option>
						<option value="price-asc">Harga terendah</option>
						<option value="price-desc">Harga tertinggi</option>
					</select>
				</label>
			</div>
		</div>

		<p class="sr-only" role="status">{products.length} produk ditampilkan</p>

		{#if products.length > 0}
			<h2 class="sr-only">Produk</h2>
			<!-- A new category brings its products in together -->
			{#key category}
				<div class="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
					{#each products as product (product.id)}
						<ProductCard
							id={product.id}
							category={product.category}
							image={product.images[0]}
							title={product.name}
							description={product.shortDescription}
							price={formatPrice(product.price, product.currency)}
							numericPrice={product.price}
							rating={product.rating}
							reviews={product.reviewsCount}
							href={resolve(`/store/${product.id}`)}
						/>
					{/each}
				</div>
			{/key}
		{:else}
			<div class="py-20">
				<p class="text-2xl font-medium tracking-tight">Tidak ada produk yang cocok.</p>
				<p class="mt-2 text-ink-soft">Coba kata lain, atau tampilkan semua produk.</p>
				<Button variant="secondary" class="mt-6" onclick={reset}>Tampilkan semua</Button>
			</div>
		{/if}
	</section>

	<SplitSection title="Cara membeli">
		<ol class="border-t border-rule">
			{#each steps as step, index (step.title)}
				<li
					{@attach reveal}
					data-motion
					class="grid grid-cols-[2.5rem_minmax(0,1fr)] border-b border-rule py-7"
				>
					<span class="text-xl text-ink-soft sm:text-2xl" aria-hidden="true">{index + 1}</span>
					<div>
						<h3 class="text-xl leading-snug font-medium sm:text-2xl">{step.title}</h3>
						<p class="mt-2 leading-relaxed text-ink-soft">{step.description}</p>
					</div>
				</li>
			{/each}
		</ol>
	</SplitSection>

	<ContactPanel title="Belum menemukan yang Anda cari?" label="Tanya Andika" />
</div>
