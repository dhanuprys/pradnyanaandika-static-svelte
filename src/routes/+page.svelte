<script lang="ts">
	import {
		ArrowRight,
		GraduationCap,
		FlaskConical,
		ShieldCheck,
		Quote,
		Bot,
		MonitorPlay,
		Lightbulb,
		BookOpen,
		Download
	} from '@lucide/svelte';
	import { resolve } from '$app/paths';
	import { profileConfig } from '$cms/pages';
	import Button from '$lib/components/ui/Button.svelte';
	import StatBadge from '$lib/components/ui/StatBadge.svelte';
	import SectionTitle from '$lib/components/ui/SectionTitle.svelte';
	import PortfolioCard from '$lib/components/ui/PortfolioCard.svelte';
	import ProductCard from '$lib/components/ui/ProductCard.svelte';
	import ArticleCard from '$lib/components/ui/ArticleCard.svelte';
	import SEO from '$lib/components/seo/SEO.svelte';
	import { SITE_CONFIG } from '$cms/site';
	import { getFeaturedResearch, RESEARCH_CATEGORY_LABELS } from '$cms';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const featuredResearch = getFeaturedResearch();
</script>

<SEO
	title="I Ketut Andika Pradnyana | Andika Academy - AI Education, VR & Scopus"
	description="Situs resmi I Ketut Andika Pradnyana, S.Pd., M.Pd. & Andika Academy. Center of Excellence dalam AI Education, VR Learning, Publikasi Jurnal Scopus, & Metodologi Penelitian."
	canonical="{SITE_CONFIG.url}/"
/>

<!-- Hero Section -->
<section class="relative overflow-hidden bg-primary-950 pt-24 pb-14 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-0">
	<!-- Background graphic -->
	<div
		class="absolute inset-0 z-0 opacity-20"
		style="background-image: radial-gradient(circle at 1px 1px, white 1px, transparent 0); background-size: 40px 40px;"
	></div>
	<div class="absolute top-0 right-0 translate-x-1/3 -translate-y-12 opacity-30">
		<div class="h-96 w-96 rounded-full bg-primary-500 blur-3xl"></div>
	</div>

	<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div
			class="flex flex-col-reverse items-center gap-8 pt-6 sm:pt-10 lg:flex-row lg:items-end lg:gap-16 lg:pt-0"
		>
			<!-- Persona Image (Left side on desktop, bottom on mobile) -->
			<div class="flex w-full shrink-0 items-end justify-center lg:w-auto lg:justify-start">
				<img
					src="/images/andika.png"
					alt="I Ketut Andika"
					class="h-auto max-h-[340px] w-auto object-contain object-bottom drop-shadow-2xl sm:max-h-[440px] lg:max-h-[600px]"
				/>
			</div>

			<!-- Text Content (Right side) -->
			<div class="w-full flex-1 text-center lg:pb-24 lg:text-left">
				<h1
					class="mb-3 font-display text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
				>
					<!-- eslint-disable-next-line svelte/no-at-html-tags -->
					{@html profileConfig.name.replace(
						'Pradnyana,',
						'Pradnyana, <br class="hidden sm:inline" />'
					)}
				</h1>
				<p class="mb-4 text-base font-semibold text-blue-300 sm:text-lg">
					{profileConfig.role}
				</p>
				<p
					class="mx-auto mb-8 max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base lg:mx-0"
				>
					{profileConfig.description}
				</p>
				<div
					class="mb-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4 lg:justify-start"
				>
					<Button
						variant="primary"
						size="lg"
						href={resolve('/portofolio')}
						class="w-full justify-center sm:w-auto"
					>
						Jelajahi Riset & Inovasi <ArrowRight class="ml-2 h-5 w-5" />
					</Button>
					<Button
						variant="secondary"
						size="lg"
						href={SITE_CONFIG.author.cvUrl}
						target="_blank"
						class="hover:bg-accent-600! w-full justify-center bg-accent-500! text-white! sm:w-auto"
					>
						Unduh CV <Download class="ml-2 h-5 w-5" />
					</Button>
				</div>
				<!-- External Links -->
				<div
					class="flex flex-wrap items-center justify-center gap-4 text-xs font-semibold text-slate-300 sm:gap-6 sm:text-sm lg:justify-start"
				>
					{#each profileConfig.badges as badge (badge.name)}
						<svelte:element
							this={badge.url && badge.url !== '#' ? 'a' : 'div'}
							href={badge.url !== '#' ? badge.url : undefined}
							target={badge.url !== '#' ? '_blank' : undefined}
							rel={badge.url !== '#' ? 'noopener noreferrer' : undefined}
							class="flex items-center gap-2 rounded-lg border border-white/10 bg-white/10 px-3 py-1.5 transition-colors hover:bg-white/20"
						>
							{#if badge.svg}
								<div class="h-4 w-4 text-blue-400 [&>svg]:h-full [&>svg]:w-full">
									<!-- eslint-disable-next-line svelte/no-at-html-tags -->
									{@html badge.svg}
								</div>
							{:else if badge.label}
								<span
									class="rounded {badge.labelBg} px-1.5 py-0.5 text-xs font-extrabold {badge.labelColor}"
									>{badge.label}</span
								>
							{:else if badge.icon}
								<badge.icon class="h-4 w-4 text-blue-400" />
							{/if}
							<span>{badge.name}</span>
						</svelte:element>
					{/each}
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Stats Bar -->
<section class="relative z-20 mx-auto -mt-10 sm:-mt-12 lg:-mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
	<div
		class="grid grid-cols-2 gap-2 sm:gap-4 rounded-3xl border border-slate-200/80 bg-white/95 p-3 sm:p-6 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.07)] backdrop-blur-md md:grid-cols-4 md:divide-x md:divide-slate-100"
	>
		<StatBadge icon={GraduationCap} value="35+" label="Publikasi" class="justify-center" />
		<StatBadge icon={FlaskConical} value="20+" label="Penelitian" class="justify-center" />
		<StatBadge icon={ShieldCheck} value="15+" label="HKI & Paten" class="justify-center" />
		<StatBadge icon={Quote} value="500+" label="Sinta Score" class="justify-center" />
	</div>
</section>

<!-- Expertise Section (Bento Grid) -->
<section class="bg-slate-50/70 py-16 lg:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-10 text-center sm:text-left">
			<span class="mb-2 inline-block text-xs font-bold tracking-wider text-blue-600 uppercase">
				Pilar Riset & Spesialisasi
			</span>
			<h2 class="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
				Bidang Keahlian Akademik
			</h2>
			<p class="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500 sm:text-base">
				Fokus integrasi teknologi cerdas dan pedagogi transformatif untuk memajukan riset dan mutu pembelajaran masa depan.
			</p>
		</div>

		<div class="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
			<!-- Bento Card 1: AI Education (Feature - 6 cols) -->
			<div
				class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl lg:col-span-6 sm:p-8"
			>
				<div class="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-blue-500/10 blur-2xl transition-all duration-500 group-hover:bg-blue-500/20"></div>
				<div>
					<div class="mb-6 flex items-center justify-between">
						<div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-md shadow-blue-500/20">
							<Bot class="h-6 w-6" />
						</div>
						<span class="rounded-full border border-blue-200 bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
							Flagship Research
						</span>
					</div>
					<h3 class="mb-2 text-xl font-extrabold text-slate-900 transition-colors group-hover:text-blue-600">
						AI in Education
					</h3>
					<p class="text-sm leading-relaxed text-slate-600">
						Pemanfaatan Artificial Intelligence & LLM dalam pembelajaran adaptif, kurasi konten otomatis, dan personalisasi pengalaman belajar mahasiswa & guru.
					</p>
				</div>
				<div class="mt-8 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
					<span class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">Adaptive Learning</span>
					<span class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">GenAI Assessment</span>
					<span class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">Prompt Pedagogy</span>
				</div>
			</div>

			<!-- Bento Card 2: VR Learning (Feature - 6 cols) -->
			<div
				class="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl lg:col-span-6 sm:p-8"
			>
				<div class="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-indigo-500/10 blur-2xl transition-all duration-500 group-hover:bg-indigo-500/20"></div>
				<div>
					<div class="mb-6 flex items-center justify-between">
						<div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-600 text-white shadow-md shadow-indigo-500/20">
							<MonitorPlay class="h-6 w-6" />
						</div>
						<span class="rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
							Immersive Lab
						</span>
					</div>
					<h3 class="mb-2 text-xl font-extrabold text-slate-900 transition-colors group-hover:text-indigo-600">
						Virtual Reality Learning
					</h3>
					<p class="text-sm leading-relaxed text-slate-600">
						Rancang bangun lingkungan virtual 3D, simulasi praktikum digital, dan skenario pembelajaran imersif dengan headset VR untuk retensi kognitif maksimal.
					</p>
				</div>
				<div class="mt-8 flex flex-wrap gap-2 border-t border-slate-100 pt-5">
					<span class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">Spatial Computing</span>
					<span class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">3D Simulation</span>
					<span class="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">Metaverse Learning</span>
				</div>
			</div>

			<!-- Bento Card 3: Educational Technology (6 cols) -->
			<div
				class="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg lg:col-span-6 sm:p-7"
			>
				<div class="flex items-start gap-4">
					<div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
						<Lightbulb class="h-5 w-5" />
					</div>
					<div>
						<h3 class="mb-1 text-base font-bold text-slate-900 transition-colors group-hover:text-blue-600">
							Educational Technology
						</h3>
						<p class="text-xs leading-relaxed text-slate-600 sm:text-sm">
							Integrasi teknologi digital, evaluasi instrumen, dan metodologi pembelajaran modern untuk akselerasi efektivitas kurikulum perguruan tinggi dan sekolah.
						</p>
					</div>
				</div>
			</div>

			<!-- Bento Card 4: Learning Media Development (6 cols) -->
			<div
				class="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg lg:col-span-6 sm:p-7"
			>
				<div class="flex items-start gap-4">
					<div class="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition-colors group-hover:bg-blue-600 group-hover:text-white">
						<BookOpen class="h-5 w-5" />
					</div>
					<div>
						<h3 class="mb-1 text-base font-bold text-slate-900 transition-colors group-hover:text-blue-600">
							Learning Media Development
						</h3>
						<p class="text-xs leading-relaxed text-slate-600 sm:text-sm">
							Pengembangan modul ajar terstandar, aplikasi pembelajaran interaktif berbasis web, serta materi pelatihan akademik terdaftar HKI.
						</p>
					</div>
				</div>
			</div>
		</div>
	</div>
</section>

<!-- Featured Portfolio -->
<section class="bg-white py-14 sm:py-20 lg:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-8 flex items-end justify-between border-b border-gray-200 pb-4 sm:mb-10">
			<SectionTitle title="Riset & Inovasi Unggulan" align="left" class="mb-0" />
			<a
				href={resolve('/portofolio')}
				class="hidden items-center text-sm font-semibold text-primary-600 hover:text-primary-700 sm:flex"
			>
				Buka Semua Riset & Inovasi <ArrowRight class="ml-1 h-4 w-4" />
			</a>
		</div>
		<div class="grid gap-6 sm:gap-8 md:grid-cols-3">
			{#each featuredResearch as item (item.id)}
				<PortfolioCard
					image={item.image}
					category={RESEARCH_CATEGORY_LABELS[item.category]}
					title={item.title}
					description={item.shortDescription || item.description}
					href={item.targetUrl || resolve('/portofolio')}
				/>
			{/each}
		</div>
		<div class="mt-8 flex justify-center sm:hidden">
			<a
				href={resolve('/portofolio')}
				class="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-100"
			>
				Lihat Semua Portofolio <ArrowRight class="h-3.5 w-3.5 text-blue-600" />
			</a>
		</div>
	</div>
</section>

<!-- Best Selling Products -->
<section class="bg-slate-50 py-14 sm:py-20 lg:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-8 flex items-end justify-between border-b border-gray-200 pb-4 sm:mb-10">
			<SectionTitle title="Modul & Buku Digital Akademik" align="left" class="mb-0" />
			<a
				href={resolve('/store')}
				class="hidden items-center text-sm font-semibold text-primary-600 hover:text-primary-700 sm:flex"
			>
				Buka Katalog Modul & Buku <ArrowRight class="ml-1 h-4 w-4" />
			</a>
		</div>
		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each data.products.slice(0, 4) as product (product.id)}
				<ProductCard
					id={product.id}
					image={product.images[0]}
					title={product.name}
					description={product.shortDescription}
					price={new Intl.NumberFormat('id-ID', {
						style: 'currency',
						currency: product.currency
					}).format(product.price)}
					numericPrice={product.price}
					rating={product.rating}
					reviews={product.reviewsCount}
					href={resolve(`/store/${product.id}`)}
				/>
			{/each}
		</div>
		<div class="mt-8 flex justify-center sm:hidden">
			<a
				href={resolve('/store')}
				class="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-xs font-bold text-slate-800 shadow-xs transition-colors hover:bg-slate-50"
			>
				Lihat Semua Produk <ArrowRight class="h-3.5 w-3.5 text-blue-600" />
			</a>
		</div>
	</div>
</section>

<!-- Latest Articles -->
<section class="bg-white py-14 sm:py-20 lg:py-24">
	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="mb-8 flex items-end justify-between border-b border-gray-200 pb-4 sm:mb-10">
			<SectionTitle title="Wawasan & Publikasi Edukasi" align="left" class="mb-0" />
			<a
				href={resolve('/blogs')}
				class="hidden items-center text-sm font-semibold text-primary-600 hover:text-primary-700 sm:flex"
			>
				Baca Seluruh Artikel <ArrowRight class="ml-1 h-4 w-4" />
			</a>
		</div>
		<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each data.posts.slice(0, 4) as post (post.slug)}
				<ArticleCard
					image={post.image || ''}
					category={post.metadata.tags[0]}
					date={new Date(post.metadata.date).toLocaleDateString('id-ID', {
						day: 'numeric',
						month: 'long',
						year: 'numeric'
					})}
					title={post.metadata.title}
					href={resolve(`/blogs/${post.slug}`)}
				/>
			{/each}
		</div>
		<div class="mt-8 flex justify-center sm:hidden">
			<a
				href={resolve('/blogs')}
				class="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-bold text-slate-800 transition-colors hover:bg-slate-100"
			>
				Lihat Semua Artikel <ArrowRight class="h-3.5 w-3.5 text-blue-600" />
			</a>
		</div>
	</div>
</section>
