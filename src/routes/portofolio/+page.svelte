<script lang="ts">
	import { resolve } from '$app/paths';
	import {
		getAllHki,
		getAllInovasi,
		getAllPengabdian,
		getAllPublications,
		getAllResearch,
		getHkiSchema,
		getInovasiSchema,
		getPengabdianSchema,
		getPublicationSchema,
		getResearchSchema,
		INOVASI_STATUS_LABELS
	} from '$cms';
	import { ACADEMIC_PROFILES, SITE_CONFIG } from '$cms/site';
	import type { RiceStage } from '$lib/components/art/RicePlant.svelte';
	import SEO from '$lib/components/seo/SEO.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import ContactPanel from '$lib/components/ui/ContactPanel.svelte';
	import FilterBar from '$lib/components/ui/FilterBar.svelte';
	import PageIntro from '$lib/components/ui/PageIntro.svelte';
	import SplitSection from '$lib/components/ui/SplitSection.svelte';
	import WorkList, { type WorkItem } from '$lib/components/ui/WorkList.svelte';
	import { splitYear } from '$lib/format';
	import { reveal } from '$lib/motion';

	const newestFirst = (a: { year: number }, b: { year: number }) => b.year - a.year;

	const research = getAllResearch().toSorted(newestFirst);
	const publications = getAllPublications().toSorted(newestFirst);
	const hki = getAllHki();
	const pengabdian = getAllPengabdian().toSorted(newestFirst);
	const inovasi = getAllInovasi();

	// The plant grows from root to ripe grain down the page
	const sections: { id: string; title: string; stage: RiceStage; items: WorkItem[] }[] = [
		{
			id: 'penelitian',
			title: 'Penelitian',
			stage: 'root',
			items: research.map((item) => ({
				id: item.id,
				date: String(item.year),
				title: item.title,
				source: splitYear(item.funding).text,
				description: item.shortDescription ?? item.description
			}))
		},
		{
			id: 'publikasi',
			title: 'Publikasi',
			stage: 'sprout',
			items: publications.map((item) => ({
				id: item.id,
				date: String(item.year),
				title: item.title,
				source: `${item.journal}, ${item.indexing}`
			}))
		},
		{
			id: 'inovasi',
			title: 'Inovasi',
			stage: 'growing',
			items: inovasi.map((item) => ({
				id: item.id,
				date: INOVASI_STATUS_LABELS[item.status],
				title: item.title,
				source: item.techStack.join(', '),
				description: item.description,
				href: resolve(`/portofolio/inovasi/${item.id}`),
				linkLabel: 'Lihat detail'
			}))
		},
		{
			id: 'hki',
			title: 'Hak kekayaan intelektual',
			stage: 'flowering',
			items: hki
				.map((item) => ({
					id: item.id,
					date: item.registrationDate.slice(-4),
					title: item.title,
					source: `${item.hkiType}, nomor ${item.registrationNumber}`,
					description: item.description
				}))
				.toSorted((a, b) => Number(b.date) - Number(a.date))
		},
		{
			id: 'pengabdian',
			title: 'Pengabdian',
			stage: 'ripe',
			items: pengabdian.map((item) => ({
				id: item.id,
				date: String(item.year),
				title: item.title,
				source: `${item.partner}, ${item.location}`,
				description: item.description
			}))
		}
	];

	const filters = [
		{ id: 'all', label: 'Semua' },
		{ id: 'penelitian', label: 'Penelitian' },
		{ id: 'publikasi', label: 'Publikasi' },
		{ id: 'inovasi', label: 'Inovasi' },
		{ id: 'hki', label: 'HKI' },
		{ id: 'pengabdian', label: 'Pengabdian' },
		{ id: 'buku', label: 'Buku dan modul' }
	];

	let active = $state('all');

	const isVisible = (id: string) => active === 'all' || active === id;

	const pageSchemas = [
		...research.map(getResearchSchema),
		...publications.map(getPublicationSchema),
		...hki.map(getHkiSchema),
		...pengabdian.map(getPengabdianSchema),
		...inovasi.map(getInovasiSchema)
	];

	const profileLinkClass =
		'inline-flex min-h-11 items-center font-medium transition-colors hover:text-blue';
</script>

<SEO
	title="Portofolio Karya & Inovasi | I Ketut Andika Pradnyana"
	description="Portofolio lengkap karya penelitian, publikasi Scopus, HKI, pengabdian masyarakat, & inovasi AI/VR I Ketut Andika Pradnyana."
	canonical="{SITE_CONFIG.url}/portofolio"
	jsonLd={pageSchemas}
/>

<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
	<PageIntro
		title="Portofolio"
		lead="Penelitian, publikasi, inovasi, dan pengabdian tentang AI, virtual reality, dan teknologi pembelajaran."
	>
		<div class="mt-10">
			<FilterBar label="Saring portofolio" options={filters} bind:value={active} />
		</div>
	</PageIntro>

	{#each sections as section (section.id)}
		{#if isVisible(section.id)}
			<SplitSection title={section.title} stage={section.stage}>
				{#snippet aside()}
					{#if section.id === 'publikasi'}
						<ul class="flex flex-wrap gap-x-8 lg:flex-col">
							{#each [{ name: 'Google Scholar', url: ACADEMIC_PROFILES.scholar }, { name: 'SINTA', url: ACADEMIC_PROFILES.sinta }, { name: 'ORCID', url: ACADEMIC_PROFILES.orcid }] as profile (profile.url)}
								<li>
									<a
										href={profile.url}
										target="_blank"
										rel="noopener noreferrer external"
										class={profileLinkClass}>{profile.name}</a
									>
								</li>
							{/each}
						</ul>
					{/if}
				{/snippet}
				<WorkList items={section.items} />
			</SplitSection>
		{/if}
	{/each}

	{#if isVisible('buku')}
		<SplitSection title="Buku dan modul">
			<p {@attach reveal} data-motion class="max-w-xl text-xl leading-relaxed">
				Modul penelitian, template skripsi, dan kursus analisis data tersedia di Academy Store.
			</p>
			<Button variant="secondary" href={resolve('/store')} class="mt-7">Buka store</Button>
		</SplitSection>
	{/if}

	<ContactPanel title="Ingin bekerja sama dalam riset atau pelatihan?" />
</div>
