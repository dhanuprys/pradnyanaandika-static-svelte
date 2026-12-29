<script lang="ts">
	import type { Component } from 'svelte';
	import { resolve } from '$app/paths';
	import { SITE_CONFIG } from '$cms/site';
	import SEO from '$lib/components/seo/SEO.svelte';
	import BackLink from '$lib/components/ui/BackLink.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import ProductCard from '$lib/components/ui/ProductCard.svelte';
	import { formatDate, formatPrice } from '$lib/format';
	import type { PageProps } from './$types';
	import { intro, reveal } from '$lib/motion';

	let { data }: PageProps = $props();

	const Content: Component = $derived(data.content);

	let copyLabel = $state('Salin tautan');

	async function copyLink() {
		try {
			await navigator.clipboard.writeText(window.location.href);
			copyLabel = 'Tautan disalin';
		} catch {
			copyLabel = 'Gagal menyalin';
		}
		setTimeout(() => (copyLabel = 'Salin tautan'), 2000);
	}

	const articleSchema = $derived({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		'@id': `${SITE_CONFIG.url}/blogs/${data.slug}#article`,
		headline: data.metadata.title,
		description: data.metadata.description,
		datePublished: data.metadata.date,
		dateModified: data.metadata.updated ?? data.metadata.date,
		image: data.image || data.metadata.ogImage || SITE_CONFIG.defaultOgImage,
		author: {
			'@type': 'Person',
			name: SITE_CONFIG.author.name,
			url: `${SITE_CONFIG.url}/about`
		},
		publisher: {
			'@type': 'Organization',
			name: SITE_CONFIG.name,
			url: SITE_CONFIG.url,
			logo: {
				'@type': 'ImageObject',
				url: SITE_CONFIG.publisher.logo
			}
		},
		mainEntityOfPage: {
			'@type': 'WebPage',
			'@id': `${SITE_CONFIG.url}/blogs/${data.slug}`
		}
	});
</script>

<SEO
	title="{data.metadata.title} | I Ketut Andika Pradnyana"
	description={data.metadata.description}
	canonical="{SITE_CONFIG.url}/blogs/{data.slug}"
	type="article"
	image={data.image || data.metadata.ogImage || SITE_CONFIG.defaultOgImage}
	publishedTime={data.metadata.date}
	modifiedTime={data.metadata.updated}
	keywords={[...SITE_CONFIG.keywords, ...(data.metadata.tags ?? [])]}
	jsonLd={articleSchema}
/>

<div class="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
	<BackLink href={resolve('/blogs')}>Semua tulisan</BackLink>

	<article {@attach intro} data-motion data-hero class="mx-auto max-w-[44rem] pt-14 lg:pt-20">
		<header>
			{#if data.metadata.draft}
				<p class="mb-6 rounded-lg bg-mist px-4 py-3">Draf. Belum tampil di situs publik.</p>
			{/if}
			<h1 class="text-4xl leading-[1.08] font-medium tracking-[-0.035em] sm:text-6xl">
				{data.metadata.title}
			</h1>
			<p class="mt-6 text-xl leading-relaxed text-ink-soft">
				{data.metadata.description}
			</p>
			<p class="mt-6 flex flex-wrap gap-x-6 text-ink-soft">
				<time datetime={data.metadata.date}>{formatDate(data.metadata.date)}</time>
				<span>{data.readingTime}</span>
			</p>
		</header>

		<div class="prose prose-lg mt-12 max-w-none"><Content /></div>

		<footer
			class="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-rule pt-6"
		>
			<div>
				<p class="font-medium">{SITE_CONFIG.author.shortName}</p>
				<a
					href={resolve('/about')}
					class="inline-flex min-h-11 items-center text-ink-soft transition-colors hover:text-ink"
				>
					Tentang penulis
				</a>
			</div>
			<Button variant="secondary" onclick={copyLink}>
				<span aria-live="polite">{copyLabel}</span>
			</Button>
		</footer>
	</article>

	{#if data.relatedProducts.length > 0}
		<section class="mx-auto max-w-[44rem] pt-24">
			<h2
				{@attach reveal}
				data-motion
				class="mb-8 text-3xl font-medium tracking-[-0.03em] sm:text-4xl"
			>
				Materi terkait
			</h2>
			<div class="grid gap-x-6 gap-y-12 sm:grid-cols-2">
				{#each data.relatedProducts as item (item.id)}
					<ProductCard
						id={item.id}
						category={item.category}
						image={item.images[0]}
						title={item.name}
						description={item.shortDescription}
						price={formatPrice(item.price, item.currency)}
						numericPrice={item.price}
						href={resolve(`/store/${item.id}`)}
					/>
				{/each}
			</div>
		</section>
	{/if}
</div>
