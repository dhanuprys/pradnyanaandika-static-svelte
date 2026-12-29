<script lang="ts">
	import { absoluteUrl, SITE_CONFIG } from '$cms/site';
	import JsonLd from './JsonLd.svelte';

	interface Props {
		title: string;
		description: string;
		/** Path of this page, such as `/about` */
		path: string;
		type?: 'website' | 'article' | 'profile';
		/** Path or address of the sharing image */
		image?: string;
		publishedTime?: string;
		modifiedTime?: string;
		/** Keeps the page out of search results */
		noindex?: boolean;
		jsonLd?: object[];
	}

	let {
		title,
		description,
		path,
		type = 'website',
		image,
		publishedTime,
		modifiedTime,
		noindex = false,
		jsonLd = []
	}: Props = $props();

	// Search results cut titles off at about 60 characters, so the site name is
	// only added when the whole title still fits
	const suffix = ` | ${SITE_CONFIG.name}`;
	const fullTitle = $derived(
		title.includes(SITE_CONFIG.name) || title.length + suffix.length > 60 ? title : title + suffix
	);
	const url = $derived(absoluteUrl(path));
</script>

<!-- Every page uses this once. The layout must not, or the tags would appear twice. -->
<svelte:head>
	<title>{fullTitle}</title>
	<meta name="description" content={description} />
	{#if noindex}
		<meta name="robots" content="noindex" />
	{:else}
		<meta name="robots" content="max-image-preview:large" />
	{/if}
	<link rel="canonical" href={url} />

	<meta property="og:site_name" content={SITE_CONFIG.name} />
	<meta property="og:locale" content="id_ID" />
	<meta property="og:type" content={type} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={url} />
	<meta property="og:image" content={absoluteUrl(image ?? SITE_CONFIG.shareImage.path)} />
	{#if image}
		<meta property="og:image:alt" content={title} />
	{:else}
		<meta property="og:image:width" content="1200" />
		<meta property="og:image:height" content="630" />
		<meta property="og:image:alt" content={SITE_CONFIG.shareImage.alt} />
	{/if}
	{#if type === 'article'}
		{#if publishedTime}
			<meta property="article:published_time" content={publishedTime} />
		{/if}
		{#if modifiedTime}
			<meta property="article:modified_time" content={modifiedTime} />
		{/if}
	{/if}
	<!-- X reads the rest from the og: tags above -->
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>

{#if jsonLd.length > 0}
	<JsonLd items={jsonLd} />
{/if}
