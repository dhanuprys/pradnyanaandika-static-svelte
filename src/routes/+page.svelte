<script lang="ts">
	import { Download } from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import { getFeaturedResearch } from '$cms';
	import { ACADEMIC_PROFILES, SITE_CONFIG } from '$cms/site';
	import poseImg from '$lib/assets/images/pose.png';
	import SEO from '$lib/components/seo/SEO.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import ProductCard from '$lib/components/ui/ProductCard.svelte';
	import WorkList from '$lib/components/ui/WorkList.svelte';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const research = getFeaturedResearch().map((item) => ({
		id: item.id,
		date: String(item.year),
		title: item.title,
		// The year already has its own column
		source: item.funding.replace(/\s*\(\d{4}\)$/, ''),
		description: item.shortDescription ?? item.description
	}));

	const fields = [
		{
			name: 'AI dalam pendidikan',
			description:
				'Pembelajaran adaptif, asisten belajar, dan penilaian esai otomatis untuk mahasiswa dan guru.'
		},
		{
			name: 'Pembelajaran virtual reality',
			description: 'Simulasi praktikum dan lingkungan belajar 3D, seperti laboratorium biologi.'
		},
		{
			name: 'Teknologi pendidikan',
			description: 'Learning analytics, evaluasi instrumen, dan metodologi pembelajaran.'
		},
		{
			name: 'Pengembangan media belajar',
			description: 'Modul ajar, aplikasi pembelajaran berbasis web, dan materi pelatihan.'
		}
	];

	const leadPost = $derived(data.posts[0]);
	const otherPosts = $derived(data.posts.slice(1));

	function formatDate(date: string) {
		return new Date(date).toLocaleDateString('id-ID', {
			day: 'numeric',
			month: 'long',
			year: 'numeric'
		});
	}

	function formatPrice(price: number, currency: string) {
		return new Intl.NumberFormat('id-ID', {
			style: 'currency',
			currency,
			maximumFractionDigits: 0
		}).format(price);
	}

	const moreLinkClass =
		'inline-flex min-h-11 items-center font-medium text-cloth underline underline-offset-4 hover:decoration-2';
</script>

<SEO
	title="I Ketut Andika Pradnyana | Andika Academy - AI Education, VR & Scopus"
	description="Situs resmi I Ketut Andika Pradnyana, S.Pd., M.Pd. & Andika Academy. Center of Excellence dalam AI Education, VR Learning, Publikasi Jurnal Scopus, & Metodologi Penelitian."
	canonical="{SITE_CONFIG.url}/"
/>

<!-- Title page: the site opens like a bound thesis -->
<section class="grid lg:grid-cols-[5fr_7fr]">
	<div
		class="relative order-1 h-80 overflow-hidden bg-board sm:h-[28rem] lg:order-none lg:h-auto lg:min-h-[42rem]"
	>
		<img
			src={poseImg}
			alt="I Ketut Andika Pradnyana"
			width="1021"
			height="1540"
			fetchpriority="high"
			class="absolute top-8 left-1/2 h-auto w-72 max-w-none -translate-x-1/2 sm:w-96 lg:top-14 lg:w-[30rem]"
		/>
	</div>

	<div class="title-page bg-cloth p-4 pl-8 text-foil sm:p-6 sm:pl-14 lg:p-8 lg:pl-16">
		<div
			class="flex h-full flex-col items-center justify-between gap-12 border border-foil px-5 py-12 text-center sm:px-10 lg:py-16"
		>
			<p class="font-display text-xl">Andika Academy</p>
			<div class="max-w-2xl">
				<h1 class="text-4xl leading-[1.1] font-semibold sm:text-5xl xl:text-6xl">
					I Ketut Andika Pradnyana, <span class="whitespace-nowrap">S.Pd., M.Pd.</span>
				</h1>
				<p class="mt-6 font-display text-xl leading-snug sm:text-2xl">{SITE_CONFIG.author.role}</p>
				<p class="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white sm:text-lg">
					Meneliti AI dan virtual reality untuk pembelajaran, serta membimbing metodologi
					penelitian, analisis data, dan publikasi ilmiah.
				</p>
				<div class="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
					<Button variant="foil" href={resolve('/portofolio')}>Lihat riset</Button>
					<Button variant="foil-outline" href={SITE_CONFIG.author.cvUrl} target="_blank">
						<Download class="h-4 w-4" /> Unduh CV
					</Button>
				</div>
			</div>
			<p class="font-display text-lg leading-snug">
				Universitas Pendidikan Ganesha<br />Singaraja, Bali
			</p>
		</div>
	</div>
</section>

<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
	<section class="grid gap-8 py-16 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:py-24">
		<h2 class="text-3xl leading-tight font-semibold sm:text-4xl">Bidang riset</h2>
		<dl class="grid gap-x-12 gap-y-9 sm:grid-cols-2">
			{#each fields as field (field.name)}
				<div>
					<dt class="font-display text-xl font-semibold sm:text-2xl">{field.name}</dt>
					<dd class="mt-2 leading-relaxed text-ink-soft">{field.description}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section class="pb-16 lg:pb-24">
		<h2 class="mb-8 text-3xl leading-tight font-semibold sm:text-4xl">Riset pilihan</h2>
		<WorkList items={research} />
		<div class="mt-5 flex flex-wrap gap-x-8 gap-y-1">
			<a href={resolve('/portofolio')} class={moreLinkClass}>Semua riset dan publikasi</a>
			<a
				href={ACADEMIC_PROFILES.scholar}
				target="_blank"
				rel="noopener noreferrer external"
				class={moreLinkClass}>Profil Google Scholar</a
			>
			<a
				href={ACADEMIC_PROFILES.sinta}
				target="_blank"
				rel="noopener noreferrer external"
				class={moreLinkClass}>Profil SINTA</a
			>
		</div>
	</section>
</div>

<section class="bg-board py-16 lg:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
			<h2 class="text-3xl leading-tight font-semibold sm:text-4xl">Modul dan kursus</h2>
			<a href={resolve('/store')} class={moreLinkClass}>Buka store</a>
		</div>
		<div class="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
			{#each data.products as product (product.id)}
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
	</div>
</section>

{#if leadPost}
	<section class="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
		<div class="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
			<h2 class="text-3xl leading-tight font-semibold sm:text-4xl">Tulisan terbaru</h2>
			<a href={resolve('/blogs')} class={moreLinkClass}>Semua tulisan</a>
		</div>
		<div class="grid gap-12 lg:grid-cols-2 lg:gap-16">
			<article>
				<p class="text-ink-soft">{formatDate(leadPost.metadata.date)}</p>
				<h3 class="mt-2 text-3xl leading-tight font-semibold sm:text-4xl">
					<a
						href={resolve(`/blogs/${leadPost.slug}`)}
						class="underline-offset-4 hover:text-cloth hover:underline"
					>
						{leadPost.metadata.title}
					</a>
				</h3>
				<p class="mt-4 max-w-xl text-lg leading-relaxed">{leadPost.metadata.description}</p>
			</article>
			<ul class="border-t border-rule">
				{#each otherPosts as post (post.slug)}
					<li class="border-b border-rule py-6">
						<p class="text-ink-soft">{formatDate(post.metadata.date)}</p>
						<h3 class="mt-1 text-xl leading-snug font-semibold sm:text-2xl">
							<a
								href={resolve(`/blogs/${post.slug}`)}
								class="underline-offset-4 hover:text-cloth hover:underline"
							>
								{post.metadata.title}
							</a>
						</h3>
					</li>
				{/each}
			</ul>
		</div>
	</section>
{/if}

<style>
	/* Spine edge of the bound cover */
	.title-page {
		background-image: linear-gradient(to right, var(--color-cloth-dark) 1rem, transparent 1rem);
	}

	@media (min-width: 40rem) {
		.title-page {
			background-image: linear-gradient(to right, var(--color-cloth-dark) 2rem, transparent 2rem);
		}
	}
</style>
