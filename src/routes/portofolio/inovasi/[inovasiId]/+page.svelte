<script lang="ts">
	import type { Component } from 'svelte';
	import { resolve } from '$app/paths';
	import { getInovasiSchema, INOVASI_STATUS_LABELS } from '$cms';
	import { getBreadcrumbSchema } from '$cms/site';
	import SEO from '$lib/components/seo/SEO.svelte';
	import BackLink from '$lib/components/ui/BackLink.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import ContactPanel from '$lib/components/ui/ContactPanel.svelte';
	import PageIntro from '$lib/components/ui/PageIntro.svelte';
	import SplitSection from '$lib/components/ui/SplitSection.svelte';
	import type { PageProps } from './$types';
	import { reveal } from '$lib/motion';

	let { data }: PageProps = $props();

	const inovasi = $derived(data.inovasi);
	const Content: Component = $derived(inovasi.content);
	const isWhatsapp = $derived(inovasi.demoUrl?.startsWith('https://wa.me/'));
</script>

<SEO
	title={inovasi.title}
	description={inovasi.description}
	path="/portofolio/inovasi/{inovasi.id}"
	jsonLd={[
		getInovasiSchema(inovasi),
		getBreadcrumbSchema([
			{ name: 'Portofolio', path: '/portofolio' },
			{ name: inovasi.title, path: `/portofolio/inovasi/${inovasi.id}` }
		])
	]}
/>

<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
	<BackLink href={resolve('/portofolio')}>Semua portofolio</BackLink>
	<PageIntro title={inovasi.title} lead={inovasi.description}>
		{#if inovasi.demoUrl}
			<Button
				href={inovasi.demoUrl}
				target="_blank"
				rel="noopener noreferrer external"
				class="mt-9"
			>
				{isWhatsapp ? 'Tanya lewat WhatsApp' : 'Buka demo'}
			</Button>
		{/if}
	</PageIntro>

	<SplitSection title="Tentang inovasi">
		{#snippet aside()}
			<dl class="space-y-4">
				<div>
					<dt class="text-ink-soft">Status</dt>
					<dd>{INOVASI_STATUS_LABELS[inovasi.status]}</dd>
				</div>
				<div>
					<dt class="text-ink-soft">Teknologi</dt>
					<dd>{inovasi.techStack.join(', ')}</dd>
				</div>
			</dl>
		{/snippet}
		<div {@attach reveal} data-motion class="prose prose-lg max-w-none"><Content /></div>
	</SplitSection>

	<SplitSection title="Fitur utama" stage="growing">
		<ul class="border-t border-rule">
			{#each inovasi.features as feature (feature)}
				<li {@attach reveal} data-motion class="border-b border-rule py-5 text-xl leading-snug">
					{feature}
				</li>
			{/each}
		</ul>
	</SplitSection>

	<ContactPanel title="Ingin memakai atau mengembangkan inovasi ini?" />
</div>
