<script lang="ts">
	import { BLOG_CATEGORY_LABELS } from '$cms';
	import { SITE_CONFIG } from '$cms/site';
	import FieldArt from '$lib/components/art/FieldArt.svelte';
	import PostList from '$lib/components/blog/PostList.svelte';
	import SEO from '$lib/components/seo/SEO.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import ContactPanel from '$lib/components/ui/ContactPanel.svelte';
	import FilterBar from '$lib/components/ui/FilterBar.svelte';
	import PageIntro from '$lib/components/ui/PageIntro.svelte';
	import type { PageProps } from './$types';
	import { reveal } from '$lib/motion';

	let { data }: PageProps = $props();

	const POSTS_PER_PAGE = 10;

	let category = $state('all');
	let query = $state('');
	let limit = $state(POSTS_PER_PAGE);

	// Only offer categories that contain something
	const filters = $derived([
		{ id: 'all', label: 'Semua' },
		...Object.entries(BLOG_CATEGORY_LABELS)
			.filter(([id]) => data.posts.some((post) => post.metadata.category === id))
			.map(([id, label]) => ({ id, label }))
	]);

	const posts = $derived.by(() => {
		const search = query.trim().toLowerCase();
		return data.posts.filter(
			({ metadata }) =>
				(category === 'all' || metadata.category === category) &&
				[metadata.title, metadata.description, ...(metadata.tags ?? [])].some((text) =>
					text.toLowerCase().includes(search)
				)
		);
	});

	function reset() {
		category = 'all';
		query = '';
	}
</script>

<SEO
	title="Blog & Artikel Edukasi | I Ketut Andika Pradnyana"
	description="Kumpulan artikel edukator & panduan praktis I Ketut Andika Pradnyana seputar AI Education, VR Learning, Strategi Publikasi Scopus, dan Analisis Data."
	canonical="{SITE_CONFIG.url}/blogs"
/>

<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
	<PageIntro
		title="Tulisan"
		lead="Panduan praktis tentang penelitian, analisis data, penulisan ilmiah, dan teknologi pembelajaran."
	>
		{#snippet art()}
			<FieldArt field="media" class="w-56 sm:w-72 lg:w-[26rem]" />
		{/snippet}
	</PageIntro>

	<section class="pt-12 lg:pt-16" aria-label="Daftar tulisan">
		<div {@attach reveal} data-motion class="mb-10 flex flex-wrap items-end justify-between gap-6">
			<FilterBar label="Saring topik" options={filters} bind:value={category} />
			<label class="w-full sm:w-72">
				<span class="mb-1.5 block font-medium">Cari tulisan</span>
				<input type="search" bind:value={query} class="field" />
			</label>
		</div>

		<p class="sr-only" role="status">{posts.length} tulisan ditemukan</p>

		{#if posts.length > 0}
			{#key category}
				<PostList posts={posts.slice(0, limit)} detailed />
			{/key}
			{#if posts.length > limit}
				<Button variant="secondary" class="mt-10" onclick={() => (limit += POSTS_PER_PAGE)}>
					Tampilkan lebih banyak
				</Button>
			{/if}
		{:else}
			<div class="py-20">
				<p class="text-2xl font-medium tracking-tight">Tidak ada tulisan yang cocok.</p>
				<p class="mt-2 text-ink-soft">Coba kata lain, atau tampilkan semua tulisan.</p>
				<Button variant="secondary" class="mt-6" onclick={reset}>Tampilkan semua</Button>
			</div>
		{/if}
	</section>

	<ContactPanel title="Punya topik yang ingin dibahas?" label="Usulkan topik" />
</div>
