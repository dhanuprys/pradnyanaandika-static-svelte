<script lang="ts">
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

	const headingClass = 'text-3xl leading-tight font-medium sm:text-[2.75rem]';
	const moreLinkClass =
		'inline-flex min-h-11 items-center font-medium transition-colors hover:text-blue';
</script>

<SEO
	title="I Ketut Andika Pradnyana | Andika Academy - AI Education, VR & Scopus"
	description="Situs resmi I Ketut Andika Pradnyana, S.Pd., M.Pd. & Andika Academy. Center of Excellence dalam AI Education, VR Learning, Publikasi Jurnal Scopus, & Metodologi Penelitian."
	canonical="{SITE_CONFIG.url}/"
/>

<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
	<section class="grid items-center gap-12 pt-14 lg:grid-cols-2 lg:gap-16 lg:pt-8">
		<div>
			<h1
				class="text-5xl leading-[1.02] font-medium tracking-[-0.04em] sm:text-7xl lg:text-[4.25rem] xl:text-[5rem]"
			>
				I Ketut Andika Pradnyana
			</h1>
			<p class="mt-7 max-w-lg text-xl leading-relaxed text-ink-soft">
				Dosen dan peneliti yang mengembangkan AI dan virtual reality untuk pembelajaran.
			</p>
			<div class="mt-9 flex flex-wrap items-center gap-4">
				<Button href={resolve('/portofolio')}>Lihat riset</Button>
				<Button variant="text" href={SITE_CONFIG.author.cvUrl} target="_blank">Unduh CV</Button>
			</div>
			<p class="mt-12 leading-relaxed text-ink-soft">
				S.Pd., M.Pd.<br />Universitas Pendidikan Ganesha, Bali
			</p>
		</div>

		<div class="relative h-[26rem] overflow-hidden rounded-xl bg-mist sm:h-[36rem] lg:h-[42rem]">
			<img
				src={poseImg}
				alt="I Ketut Andika Pradnyana"
				width="1021"
				height="1540"
				fetchpriority="high"
				class="absolute top-8 left-1/2 h-auto w-80 max-w-none -translate-x-1/2 sm:top-12 sm:w-[29rem] lg:w-[32rem]"
			/>
		</div>
	</section>

	<section class="grid gap-10 pt-28 lg:grid-cols-2 lg:gap-16 lg:pt-40">
		<h2 class={headingClass}>Bidang riset</h2>
		<dl class="grid gap-x-10 gap-y-10 sm:grid-cols-2">
			{#each fields as field (field.name)}
				<div>
					<dt class="text-xl leading-snug font-medium tracking-tight">{field.name}</dt>
					<dd class="mt-2 leading-relaxed text-ink-soft">{field.description}</dd>
				</div>
			{/each}
		</dl>
	</section>

	<section class="pt-28 lg:pt-40">
		<h2 class="{headingClass} mb-10">Riset pilihan</h2>
		<WorkList items={research} />
		<div class="mt-5 flex flex-wrap gap-x-8">
			<a href={resolve('/portofolio')} class={moreLinkClass}>Semua riset</a>
			<a
				href={ACADEMIC_PROFILES.scholar}
				target="_blank"
				rel="noopener noreferrer external"
				class={moreLinkClass}>Google Scholar</a
			>
			<a
				href={ACADEMIC_PROFILES.sinta}
				target="_blank"
				rel="noopener noreferrer external"
				class={moreLinkClass}>SINTA</a
			>
		</div>
	</section>

	<section class="pt-28 lg:pt-40">
		<div class="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
			<h2 class={headingClass}>Modul dan kursus</h2>
			<a href={resolve('/store')} class={moreLinkClass}>Buka store</a>
		</div>
		<div class="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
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
	</section>

	<section class="py-28 lg:py-40">
		<div class="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
			<h2 class={headingClass}>Tulisan terbaru</h2>
			<a href={resolve('/blogs')} class={moreLinkClass}>Semua tulisan</a>
		</div>
		<ul class="border-t border-rule">
			{#each data.posts as post (post.slug)}
				<li>
					<a
						href={resolve(`/blogs/${post.slug}`)}
						class="group grid gap-x-8 gap-y-2 border-b border-rule py-7 md:grid-cols-[minmax(0,1fr)_12rem]"
					>
						<h3
							class="max-w-3xl text-xl leading-snug font-medium transition-colors group-hover:text-blue sm:text-2xl"
						>
							{post.metadata.title}
						</h3>
						<p class="text-ink-soft md:pt-0.5">{formatDate(post.metadata.date)}</p>
					</a>
				</li>
			{/each}
		</ul>
	</section>
</div>
