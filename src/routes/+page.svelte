<script lang="ts">
	import { resolve } from '$app/paths';
	import { getFeaturedResearch } from '$cms';
	import { ACADEMIC_PROFILES, SITE_CONFIG } from '$cms/site';
	import FieldArt from '$lib/components/art/FieldArt.svelte';
	import poseImg from '$lib/assets/images/pose.png';
	import PostList from '$lib/components/blog/PostList.svelte';
	import SEO from '$lib/components/seo/SEO.svelte';
	import AcademicProfiles from '$lib/components/ui/AcademicProfiles.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import ContactPanel from '$lib/components/ui/ContactPanel.svelte';
	import ProductCard from '$lib/components/ui/ProductCard.svelte';
	import RiceField from '$lib/components/ui/RiceField.svelte';
	import SplitSection from '$lib/components/ui/SplitSection.svelte';
	import WorkList from '$lib/components/ui/WorkList.svelte';
	import { formatPrice, splitYear } from '$lib/format';
	import type { PageData } from './$types';
	import { intro, reveal } from '$lib/motion';

	let { data }: { data: PageData } = $props();

	const research = getFeaturedResearch().map((item) => ({
		id: item.id,
		date: String(item.year),
		title: item.title,
		// The year already has its own column
		source: splitYear(item.funding).text,
		description: item.shortDescription ?? item.description
	}));

	const fields = [
		{
			art: 'ai',
			name: 'AI dalam pendidikan',
			description:
				'Pembelajaran adaptif, asisten belajar, dan penilaian esai otomatis untuk mahasiswa dan guru.'
		},
		{
			art: 'vr',
			name: 'Pembelajaran virtual reality',
			description: 'Simulasi praktikum dan lingkungan belajar 3D, seperti laboratorium biologi.'
		},
		{
			art: 'analytics',
			name: 'Teknologi pendidikan',
			description: 'Learning analytics, evaluasi instrumen, dan metodologi pembelajaran.'
		},
		{
			art: 'media',
			name: 'Pengembangan media belajar',
			description: 'Modul ajar, aplikasi pembelajaran berbasis web, dan materi pelatihan.'
		}
	] as const;

	const moreLinkClass =
		'inline-flex min-h-11 items-center font-medium transition-colors hover:text-blue';
</script>

<SEO
	title="I Ketut Andika Pradnyana | Andika Academy - AI Education, VR & Scopus"
	description="Situs resmi I Ketut Andika Pradnyana, S.Pd., M.Pd. & Andika Academy. Center of Excellence dalam AI Education, VR Learning, Publikasi Jurnal Scopus, & Metodologi Penelitian."
	canonical="{SITE_CONFIG.url}/"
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
				I Ketut Andika Pradnyana
			</h1>
			<p class="mt-5 text-xl">S.Pd., M.Pd.</p>
			<p class="mt-5 max-w-lg text-xl leading-relaxed text-ink-soft">
				Dosen Universitas Pendidikan Ganesha yang mengembangkan AI dan virtual reality untuk
				pembelajaran.
			</p>
			<div class="mt-9 flex flex-wrap items-center gap-4">
				<Button href={resolve('/portofolio')}>Lihat riset</Button>
				<Button variant="text" href={SITE_CONFIG.author.cvUrl} target="_blank">Unduh CV</Button>
			</div>
			<AcademicProfiles class="mt-8" />
		</div>

		<div
			class="relative h-[26rem] overflow-hidden rounded-xl bg-blue-pale sm:h-[36rem] lg:h-[42rem]"
		>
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
</div>

<div class="pt-24 lg:pt-32">
	<RiceField />
</div>

<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
	<SplitSection title="Bidang riset">
		<dl class="grid gap-x-10 gap-y-14 sm:grid-cols-2">
			{#each fields as field (field.name)}
				<div {@attach reveal} data-motion>
					<dt class="text-2xl leading-snug font-medium tracking-tight text-balance">
						<FieldArt field={field.art} class="mb-5 w-44" />
						{field.name}
					</dt>
					<dd class="mt-2 leading-relaxed text-ink-soft">{field.description}</dd>
				</div>
			{/each}
		</dl>
	</SplitSection>

	<SplitSection title="Riset pilihan" stage="ripe">
		{#snippet aside()}
			<ul class="flex flex-wrap gap-x-8 lg:flex-col">
				<li><a href={resolve('/portofolio')} class={moreLinkClass}>Semua riset</a></li>
				<li>
					<a
						href={ACADEMIC_PROFILES.scholar}
						target="_blank"
						rel="noopener noreferrer external"
						class={moreLinkClass}>Google Scholar</a
					>
				</li>
				<li>
					<a
						href={ACADEMIC_PROFILES.sinta}
						target="_blank"
						rel="noopener noreferrer external"
						class={moreLinkClass}>SINTA</a
					>
				</li>
			</ul>
		{/snippet}
		<WorkList items={research} />
	</SplitSection>

	<section class="pt-24 lg:pt-32">
		<div
			{@attach reveal}
			data-motion
			class="mb-10 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2"
		>
			<h2 class="text-4xl leading-tight font-medium tracking-[-0.03em] sm:text-5xl">
				Modul dan kursus
			</h2>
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

	<SplitSection title="Tulisan terbaru">
		{#snippet aside()}
			<a href={resolve('/blogs')} class={moreLinkClass}>Semua tulisan</a>
		{/snippet}
		<PostList posts={data.posts} />
	</SplitSection>

	<ContactPanel title="Punya rencana riset, pelatihan, atau kolaborasi?" />
</div>
