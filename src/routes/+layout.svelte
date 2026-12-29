<script lang="ts">
	import './layout.css';
	import { onNavigate, afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { enterPage, leavePage, pagePart } from '$lib/motion';
	import favicon from '$lib/assets/favicon.svg';
	import Header from '$lib/components/layout/Header.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import { Toaster } from 'svelte-sonner';

	import SEO from '$lib/components/seo/SEO.svelte';
	import { getPersonSchema, getOrganizationSchema } from '$cms/site';

	import ScrollToTop from '$lib/components/ui/ScrollToTop.svelte';

	let { children } = $props();
	const baseSchemas = [getPersonSchema(), getOrganizationSchema()];

	onNavigate(async ({ from, to }) => {
		if (from?.url.pathname === to?.url.pathname) return;
		await leavePage();
		// The new page starts at its top instead of gliding there from the old position
		document.documentElement.style.scrollBehavior = 'auto';
	});

	afterNavigate(({ type }) => {
		if (type === 'enter') return;
		enterPage();
		requestAnimationFrame(() => (document.documentElement.style.scrollBehavior = ''));
	});
</script>

<SEO jsonLd={baseSchemas} />
<svelte:head><link rel="icon" href={favicon} /></svelte:head>

<div class="relative flex min-h-screen w-full flex-col bg-paper font-sans text-ink">
	<Header />
	<main {@attach pagePart} class="flex w-full grow flex-col">
		<!-- A fresh start for every address, also between two products or two articles -->
		{#key page.url.pathname}
			{@render children()}
		{/key}
	</main>
	<div {@attach pagePart}><Footer /></div>
	<ScrollToTop />
	<Toaster
		position="bottom-right"
		expand={false}
		toastOptions={{
			classes: {
				toast:
					'flex w-full items-start gap-3 rounded-xl border border-rule bg-paper p-4 font-sans text-ink',
				title: 'text-base font-medium',
				description: 'mt-0.5 text-sm text-ink-soft'
			}
		}}
	/>
</div>
