<script lang="ts">
	import { Search, ArrowRight, BookOpen, Clock, Send } from '@lucide/svelte';
	import ArticleCard from '$lib/components/ui/ArticleCard.svelte';
	import SEO from '$lib/components/seo/SEO.svelte';
	import { SITE_CONFIG } from '$cms/site';
	import { resolve } from '$app/paths';
	import { blogsConfig } from '$cms/pages';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();

	const categories = blogsConfig.categories;

	let selectedCategory = $state('all');
	let searchQuery = $state('');
	let currentPage = $state(1);
	const ITEMS_PER_PAGE = 6;

	let filteredPosts = $derived(
		data.posts.filter((post) => {
			const matchesCategory =
				selectedCategory === 'all' ||
				post.metadata.category === selectedCategory ||
				(post.metadata.tags && post.metadata.tags.includes(selectedCategory));

			const query = searchQuery.toLowerCase();
			const matchesSearch =
				!query ||
				post.metadata.title.toLowerCase().includes(query) ||
				post.metadata.description.toLowerCase().includes(query);

			return matchesCategory && matchesSearch;
		})
	);

	let featuredPost = $derived.by(() => {
		if (filteredPosts.length === 0) return null;
		const explicitFeatured = filteredPosts.find((p) => p.metadata.isFeatured);
		return explicitFeatured || filteredPosts[0];
	});

	let regularPosts = $derived.by(() => {
		if (!featuredPost) return filteredPosts;
		return filteredPosts.filter((p) => p.slug !== featuredPost.slug);
	});

	let postsToPaginate = $derived.by(() => {
		return featuredPost && regularPosts.length > 0 ? regularPosts : filteredPosts;
	});

	let totalPages = $derived.by(() => {
		return Math.max(1, Math.ceil(postsToPaginate.length / ITEMS_PER_PAGE));
	});

	let displayedPosts = $derived.by(() => {
		const start = (currentPage - 1) * ITEMS_PER_PAGE;
		return postsToPaginate.slice(start, start + ITEMS_PER_PAGE);
	});

	function selectCategory(catId: string) {
		selectedCategory = catId;
		currentPage = 1;
	}

	function handleSearchInput() {
		currentPage = 1;
	}

	function goToPage(p: number) {
		if (p >= 1 && p <= totalPages) {
			currentPage = p;
			if (typeof window !== 'undefined') {
				window.scrollTo({ top: 400, behavior: 'smooth' });
			}
		}
	}
</script>

<SEO
	title="Blog & Artikel Edukasi | I Ketut Andika Pradnyana"
	description="Kumpulan artikel edukator & panduan praktis I Ketut Andika Pradnyana seputar AI Education, VR Learning, Strategi Publikasi Scopus, dan Analisis Data."
	canonical="{SITE_CONFIG.url}/blogs"
/>

<div class="bg-slate-50/50 pb-12 text-slate-800">
	<!-- Split Hero Section (Editorial + Interactive Glassmorphism Widget) -->
	<section class="relative overflow-hidden bg-primary-950 pt-24 pb-14 text-white sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
		<div
			class="pointer-events-none absolute inset-0 z-0 opacity-15"
			style="background-image: radial-gradient(circle at 2px 2px, white 1px, transparent 0); background-size: 36px 36px;"
		></div>
		<div class="pointer-events-none absolute top-0 right-0 translate-x-1/3 -translate-y-12 opacity-30">
			<div class="h-96 w-96 rounded-full bg-blue-500 blur-3xl"></div>
		</div>

		<div class="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
				<!-- Left Column: Editorial Headline & Search -->
				<div class="text-center lg:col-span-7 lg:text-left">
					<!-- Breadcrumb -->
					<nav
						class="mb-4 flex items-center justify-center gap-2 text-xs font-semibold tracking-wider text-slate-400 uppercase lg:justify-start"
					>
						<a href={resolve('/')} class="transition-colors hover:text-white">Home</a>
						<span>/</span>
						<span class="text-blue-400">Blog & Artikel</span>
					</nav>

					<h1 class="mb-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
						{blogsConfig.hero.title}
					</h1>
					<p class="mb-8 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
						{blogsConfig.hero.description}
					</p>

					<!-- Live Search Bar -->
					<div class="relative max-w-lg">
						<input
							type="text"
							bind:value={searchQuery}
							oninput={handleSearchInput}
							placeholder={blogsConfig.hero.searchPlaceholder}
							class="w-full rounded-2xl border border-white/20 bg-white/10 py-3.5 pr-12 pl-5 text-base text-white placeholder-slate-400 shadow-xl backdrop-blur-md transition-all focus:border-blue-400 focus:bg-white/15 focus:outline-none sm:text-sm"
						/>
						<Search class="absolute top-3.5 right-4 h-5 w-5 text-slate-300" />
					</div>

					<!-- Quick Search Tags -->
					<div class="mt-4 flex flex-wrap items-center justify-center gap-2 text-xs text-slate-400 lg:justify-start">
						<span class="font-semibold text-slate-400">Paling dicari:</span>
						{#each ['AI Education', 'Scopus', 'VR Learning', 'Metodologi'] as tag (tag)}
							<button
								onclick={() => { searchQuery = tag; currentPage = 1; }}
								class="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-slate-300 transition-colors hover:border-blue-400 hover:text-white active:scale-95"
							>
								#{tag}
							</button>
						{/each}
					</div>
				</div>

				<!-- Right Column: Interactive Editor's Insight Widget -->
				<div class="lg:col-span-5">
					<div class="rounded-3xl border border-white/15 bg-white/10 p-6 shadow-2xl backdrop-blur-xl sm:p-7">
						<div class="mb-4 flex items-center justify-between border-b border-white/10 pb-3">
							<span class="inline-flex items-center gap-1.5 rounded-full bg-blue-500/20 px-3 py-1 text-xs font-bold text-blue-300">
								<BookOpen class="h-3.5 w-3.5" /> Fokus Topik Pilihan
							</span>
							<span class="text-xs font-semibold text-slate-400">
								{data.posts.length} Publikasi Aktif
							</span>
						</div>

						<p class="mb-5 text-xs leading-relaxed text-slate-300 sm:text-sm">
							Telusuri panduan praktis penulisan karya ilmiah, tren pedagogi digital, dan pemanfaatan kecerdasan buatan untuk akselerasi riset akademik.
						</p>

						<div class="space-y-2.5">
							{#each categories.slice(1, 4) as cat (cat.id)}
								<button
									onclick={() => selectCategory(cat.id)}
									class="flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 text-left transition-all hover:border-blue-400/50 hover:bg-white/10 active:scale-98"
								>
									<span class="text-xs font-bold text-white sm:text-sm">{cat.label}</span>
									<span class="inline-flex items-center gap-1 rounded-md bg-white/10 px-2 py-0.5 text-xs font-bold text-blue-300">
										Buka <ArrowRight class="h-3 w-3" />
									</span>
								</button>
							{/each}
						</div>
					</div>
				</div>
			</div>
		</div>
	</section>

	<!-- Category Filter Bar -->
	<section class="py-8">
		<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
			<div
				class="no-scrollbar flex snap-x items-center gap-2 overflow-x-auto border-b border-gray-200 pb-4 whitespace-nowrap"
			>
				{#each categories as category (category.id)}
					<button
						onclick={() => selectCategory(category.id)}
						class="flex min-h-[44px] shrink-0 snap-start items-center justify-center rounded-xl px-4 py-2.5 text-xs font-bold whitespace-nowrap transition-all sm:text-sm
						{selectedCategory === category.id
							? 'bg-blue-600 text-white shadow-xs'
							: 'border border-gray-200 bg-white text-slate-600 hover:bg-slate-50'}"
					>
						{category.label}
					</button>
				{/each}
			</div>
		</div>
	</section>

	<div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
		<!-- Featured Post (Compact height card) -->
		{#if featuredPost}
			<section class="mb-12">
				<div
					class="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xs transition-all hover:shadow-md"
				>
					<div class="flex flex-col items-stretch lg:flex-row">
						<!-- Image with controlled height -->
						<div class="relative aspect-[16/9] w-full shrink-0 lg:aspect-auto lg:w-1/2">
							<img
								src={featuredPost.image ||
									'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
								alt={featuredPost.metadata.title}
								class="h-full max-h-[300px] w-full object-cover transition-transform duration-500 group-hover:scale-105 lg:max-h-[340px]"
							/>
							<span
								class="absolute top-3 left-3 rounded-lg bg-blue-600 px-2.5 py-1 text-xs font-bold text-white shadow-xs"
							>
								ARTIKEL TERBARU
							</span>
						</div>

						<!-- Content -->
						<div class="flex flex-1 flex-col justify-between p-6 lg:p-7">
							<div>
								<div class="mb-2 flex items-center gap-3 text-xs text-slate-500">
									<span class="font-bold text-blue-600"
										>{featuredPost.metadata.tags?.[0] || 'Edukasi'}</span
									>
									<span>•</span>
									<span class="flex items-center gap-1">
										<Clock class="h-3.5 w-3.5" /> 5 min baca
									</span>
									<span>•</span>
									<span
										>{new Date(featuredPost.metadata.date).toLocaleDateString('id-ID', {
											day: 'numeric',
											month: 'short',
											year: 'numeric'
										})}</span
									>
								</div>

								<h2
									class="mb-3 text-xl leading-snug font-bold text-slate-900 transition-colors group-hover:text-blue-600 sm:text-2xl"
								>
									<a href={resolve(`/blogs/${featuredPost.slug}`)}>
										{featuredPost.metadata.title}
									</a>
								</h2>

								<p class="mb-4 line-clamp-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
									{featuredPost.metadata.description ||
										'Simak ulasan mendalam mengenai perkembangan teknologi terbaru serta implementasi praktisnya untuk efektivitas pembelajaran.'}
								</p>
							</div>

							<div class="flex items-center justify-between border-t border-gray-100 pt-3">
								<div class="flex items-center gap-2">
									<div
										class="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700"
									>
										DA
									</div>
									<span class="text-xs font-bold text-slate-800">Andika</span>
								</div>

								<a
									href={resolve(`/blogs/${featuredPost.slug}`)}
									class="inline-flex items-center text-xs font-bold text-blue-600 hover:text-blue-700"
								>
									Baca Artikel <ArrowRight
										class="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1"
									/>
								</a>
							</div>
						</div>
					</div>
				</div>
			</section>
		{/if}

		<!-- Articles Grid -->
		<section class="mb-12">
			<h2 class="mb-6 text-xl font-bold text-slate-900">Artikel Lainnya</h2>

			{#if filteredPosts.length === 0}
				<div
					class="rounded-2xl border border-gray-100 bg-white py-16 text-center text-slate-500 shadow-xs"
				>
					<BookOpen class="mx-auto mb-3 h-10 w-10 text-slate-300" />
					<p class="text-base font-semibold text-slate-700">Belum ada artikel yang sesuai.</p>
					<p class="mt-1 text-xs text-slate-400">
						Coba gunakan kata kunci pencarian atau kategori lain.
					</p>
				</div>
			{:else}
				<div class="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
					{#each displayedPosts as post (post.slug)}
						<ArticleCard
							image={post.image ||
								'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'}
							category={post.metadata.tags?.[0] || 'Edukasi'}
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
			{/if}
		</section>

		<!-- Pagination Bar -->
		{#if totalPages > 1}
			<section class="mb-12 flex justify-center">
				<nav class="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
					<button
						onclick={() => goToPage(currentPage - 1)}
						disabled={currentPage === 1}
						class="flex min-h-[44px] items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white"
					>
						Sebelumnya
					</button>

					{#each Array.from({ length: totalPages }, (_, i) => i + 1) as pageNum (pageNum)}
						<button
							onclick={() => goToPage(pageNum)}
							class="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl px-4 py-2 text-xs font-bold transition-all
							{currentPage === pageNum
								? 'bg-blue-600 text-white shadow-md'
								: 'border border-gray-200 bg-white text-slate-700 hover:bg-slate-50'}"
						>
							{pageNum}
						</button>
					{/each}

					<button
						onclick={() => goToPage(currentPage + 1)}
						disabled={currentPage === totalPages}
						class="flex min-h-[44px] items-center justify-center rounded-xl border border-gray-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:bg-slate-50 disabled:opacity-40 disabled:hover:bg-white"
					>
						Selanjutnya
					</button>
				</nav>
			</section>
		{/if}

		<!-- CTA Banner -->
		<section>
			<div
				class="flex flex-col items-center justify-between gap-6 rounded-2xl bg-blue-600 p-6 text-white shadow-md sm:flex-row sm:p-8"
			>
				<div>
					<h3 class="mb-1 text-lg font-bold text-white sm:text-xl">
						Punya topik menarik untuk dibahas?
					</h3>
					<p class="text-xs text-blue-100 sm:text-sm">
						Kirimkan ide atau tulisan Anda untuk dipublikasikan di blog kami.
					</p>
				</div>

				<a
					href={resolve('/contact')}
					class="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-xs font-bold text-blue-600 shadow-xs transition-colors hover:bg-blue-50 active:scale-95 sm:w-auto sm:text-sm"
				>
					Kirim Tulisan <Send class="h-4 w-4" />
				</a>
			</div>
		</section>
	</div>
</div>
