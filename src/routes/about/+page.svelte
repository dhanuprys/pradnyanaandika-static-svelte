<script lang="ts">
	import { resolve } from '$app/paths';
	import { aboutConfig } from '$cms/pages';
	import { ACADEMIC_PROFILES, getPersonSchema, SITE_CONFIG } from '$cms/site';
	import poseImg from '$lib/assets/images/pose.png';
	import SEO from '$lib/components/seo/SEO.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import ContactPanel from '$lib/components/ui/ContactPanel.svelte';
	import SplitSection from '$lib/components/ui/SplitSection.svelte';
	import WorkList from '$lib/components/ui/WorkList.svelte';
	import { splitYear } from '$lib/format';
	import { intro, reveal } from '$lib/motion';

	const sections = [
		{ title: 'Pendidikan', stage: 'root', items: aboutConfig.education.map(fromTimeline) },
		{
			title: 'Pengalaman mengajar',
			stage: 'growing',
			items: aboutConfig.experience.map(fromTimeline)
		},
		{ title: 'Sertifikasi', stage: 'flowering', items: aboutConfig.certifications.map(fromList) },
		{ title: 'Penghargaan dan hibah', stage: 'ripe', items: aboutConfig.achievements.map(fromList) }
	] as const;

	function fromTimeline(item: { year: string; title: string; subtitle: string }) {
		return {
			id: item.title,
			date: item.year.replace(' – ', '–'),
			title: item.title,
			source: item.subtitle
		};
	}

	function fromList(item: { title: string; subtitle: string }) {
		const { text, year } = splitYear(item.subtitle);
		return { id: item.title, date: year, title: item.title, source: text };
	}

	const profileSchema = {
		'@context': 'https://schema.org',
		'@type': 'ProfilePage',
		'@id': `${SITE_CONFIG.url}/about`,
		name: 'Profil & Biografi I Ketut Andika Pradnyana, S.Pd., M.Pd.',
		url: `${SITE_CONFIG.url}/about`,
		mainEntity: getPersonSchema()
	};
</script>

<SEO
	title="Profil I Ketut Andika Pradnyana, S.Pd., M.Pd. | Andika Academy"
	description="Biografi lengkap, riwayat pendidikan, publikasi ilmiah Scopus, sertifikasi, & prestasi I Ketut Andika Pradnyana, S.Pd., M.Pd. Pakar Teknopedagogi & AI Education."
	canonical="{SITE_CONFIG.url}/about"
	type="profile"
	jsonLd={profileSchema}
/>

<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
	<section
		{@attach intro}
		data-motion
		data-hero
		class="grid items-center gap-12 pt-14 lg:grid-cols-2 lg:gap-16 lg:pt-8"
	>
		<div>
			<h1
				class="text-5xl leading-[1.02] font-medium tracking-[-0.04em] sm:text-7xl lg:text-[4.25rem] xl:text-[5rem]"
			>
				Tentang Andika
			</h1>
			<div class="mt-7 max-w-xl space-y-5 text-xl leading-relaxed text-ink-soft">
				{#each aboutConfig.paragraphs as paragraph (paragraph)}
					<p>{paragraph}</p>
				{/each}
			</div>
			<div class="mt-9 flex flex-wrap items-center gap-4">
				<Button href={SITE_CONFIG.author.cvUrl} target="_blank">Unduh CV</Button>
				<Button variant="text" href={resolve('/portofolio')}>Lihat portofolio</Button>
			</div>
		</div>
		<div class="relative h-[26rem] overflow-hidden rounded-xl bg-mist sm:h-[36rem] lg:h-[42rem]">
			<img
				src={poseImg}
				alt={SITE_CONFIG.author.shortName}
				width="1021"
				height="1540"
				fetchpriority="high"
				class="absolute top-8 left-1/2 h-auto w-[30rem] max-w-none -translate-x-1/2 sm:top-12 sm:w-[46rem] lg:w-[50rem]"
			/>
		</div>
	</section>

	{#each sections as section (section.title)}
		<SplitSection title={section.title} stage={section.stage}>
			<WorkList items={section.items} wideDates />
		</SplitSection>
	{/each}

	<SplitSection title="Profil akademik">
		<ul class="border-t border-rule">
			{#each [{ name: 'Google Scholar', url: ACADEMIC_PROFILES.scholar }, { name: 'SINTA', url: ACADEMIC_PROFILES.sinta }, { name: 'ORCID', url: ACADEMIC_PROFILES.orcid }] as profile (profile.url)}
				<li {@attach reveal} data-motion class="border-b border-rule">
					<a
						href={profile.url}
						target="_blank"
						rel="noopener noreferrer external"
						class="block py-5 text-xl font-medium transition-colors hover:text-blue sm:text-2xl"
						>{profile.name}</a
					>
				</li>
			{/each}
		</ul>
	</SplitSection>

	<ContactPanel title="Mari berkolaborasi untuk pendidikan yang lebih baik." />
</div>
