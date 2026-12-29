<script lang="ts">
	import { Plus } from '@lucide/svelte';
	import { contactConfig, faqConfig } from '$cms/pages';
	import { SITE_CONFIG } from '$cms/site';
	import SEO from '$lib/components/seo/SEO.svelte';
	import Button from '$lib/components/ui/Button.svelte';
	import PageIntro from '$lib/components/ui/PageIntro.svelte';
	import SplitSection from '$lib/components/ui/SplitSection.svelte';
	import { accordion, reveal } from '$lib/motion';

	let formSubmitted = $state(false);

	let formData = $state({
		name: '',
		email: '',
		phone: '',
		subject: '',
		message: ''
	});

	const whatsappMessageUrl = $derived.by(() => {
		const subject =
			contactConfig.form.subjects.find((item) => item.value === formData.subject)?.label ??
			formData.subject;
		const lines = [
			'Halo Andika, saya ingin menghubungi Anda melalui situs web.',
			'',
			`Nama: ${formData.name}`,
			`Email: ${formData.email}`,
			...(formData.phone ? [`Telepon: ${formData.phone}`] : []),
			`Perihal: ${subject}`,
			'',
			formData.message
		];
		return `${SITE_CONFIG.contact.whatsappUrl}?text=${encodeURIComponent(lines.join('\n'))}`;
	});

	function handleSubmit(e: SubmitEvent) {
		e.preventDefault();
		window.open(whatsappMessageUrl, '_blank', 'noopener,noreferrer');
		formSubmitted = true;
	}

	const contacts = [
		{ ...contactConfig.cards.whatsapp, isExternal: true },
		{
			...contactConfig.cards.email,
			url: `mailto:${contactConfig.cards.email.value}`,
			isExternal: false
		}
	];
</script>

<SEO
	title="Hubungi I Ketut Andika Pradnyana | Andika Academy"
	description="Layanan konsultasi & kontak resmi I Ketut Andika Pradnyana, S.Pd., M.Pd. Bimbingan riset, konsultasi instansi, pelatihan AI Education, & pengajuan kerjasama."
	canonical="{SITE_CONFIG.url}/contact"
/>

<div class="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
	<div class="grid gap-14 lg:grid-cols-2 lg:gap-16">
		<div>
			<PageIntro title={contactConfig.hero.title} lead={contactConfig.hero.description} />
			<dl {@attach reveal} data-motion class="mt-12 space-y-7">
				{#each contacts as contact (contact.label)}
					<div>
						<dt class="text-ink-soft">{contact.label}</dt>
						<dd>
							<!-- eslint-disable svelte/no-navigation-without-resolve -->
							<a
								href={contact.url}
								target={contact.isExternal ? '_blank' : undefined}
								rel={contact.isExternal ? 'noopener noreferrer external' : undefined}
								class="inline-flex min-h-11 items-center text-xl font-medium break-all transition-colors hover:text-blue sm:text-2xl"
							>
								{contact.value}
							</a>
							<!-- eslint-enable svelte/no-navigation-without-resolve -->
							<p class="text-ink-soft">{contact.note}</p>
						</dd>
					</div>
				{/each}
				<div>
					<dt class="text-ink-soft">{contactConfig.cards.location.label}</dt>
					<dd class="mt-2 text-xl font-medium sm:text-2xl">{contactConfig.cards.location.value}</dd>
					<dd class="mt-1 text-ink-soft">{contactConfig.cards.location.note}</dd>
				</div>
			</dl>
		</div>

		<section {@attach reveal} data-motion aria-labelledby="judul-formulir" class="lg:pt-20">
			{#if formSubmitted}
				<div role="status">
					<h2 id="judul-formulir" class="text-3xl font-medium sm:text-4xl">
						{contactConfig.form.successTitle}
					</h2>
					<p class="mt-4 max-w-xl leading-relaxed text-ink-soft">
						{contactConfig.form.successMessage}
					</p>
				</div>
				<div class="mt-8 flex flex-wrap gap-4">
					<Button href={whatsappMessageUrl} target="_blank" rel="noopener noreferrer external">
						{contactConfig.form.openWhatsappText}
					</Button>
					<Button variant="secondary" onclick={() => (formSubmitted = false)}>
						Kembali ke formulir
					</Button>
				</div>
			{:else}
				<h2 id="judul-formulir" class="text-3xl font-medium sm:text-4xl">
					{contactConfig.form.title}
				</h2>
				<p class="mt-3 max-w-xl leading-relaxed text-ink-soft">{contactConfig.form.description}</p>
				<form onsubmit={handleSubmit} class="mt-8 space-y-6">
					<div class="grid gap-6 sm:grid-cols-2">
						<div>
							<label for="name" class="mb-1.5 block font-medium">Nama lengkap</label>
							<input
								type="text"
								id="name"
								autocomplete="name"
								required
								bind:value={formData.name}
								class="field"
							/>
						</div>
						<div>
							<label for="email" class="mb-1.5 block font-medium">Email</label>
							<input
								type="email"
								id="email"
								autocomplete="email"
								required
								bind:value={formData.email}
								class="field"
							/>
						</div>
						<div>
							<label for="phone" class="mb-1.5 block font-medium">
								Nomor telepon <span class="font-normal text-ink-soft">(opsional)</span>
							</label>
							<input
								type="tel"
								id="phone"
								autocomplete="tel"
								bind:value={formData.phone}
								class="field"
							/>
						</div>
						<div>
							<label for="subject" class="mb-1.5 block font-medium">Perihal</label>
							<select id="subject" required bind:value={formData.subject} class="field">
								<option value="">Pilih perihal</option>
								{#each contactConfig.form.subjects as subject (subject.value)}
									<option value={subject.value}>{subject.label}</option>
								{/each}
							</select>
						</div>
					</div>
					<div>
						<label for="message" class="mb-1.5 block font-medium">Pesan</label>
						<textarea id="message" required rows="6" bind:value={formData.message} class="field"
						></textarea>
					</div>
					<Button type="submit" class="w-full sm:w-auto">Lanjut ke WhatsApp</Button>
				</form>
			{/if}
		</section>
	</div>

	<SplitSection title="Pertanyaan umum" stage="sprout">
		<div class="border-t border-rule">
			{#each faqConfig.faqs as faq (faq.question)}
				<details
					{@attach reveal}
					{@attach accordion}
					data-motion
					class="group border-b border-rule"
				>
					<summary
						class="flex cursor-pointer list-none items-start justify-between gap-6 py-6 text-xl leading-snug font-medium transition-colors hover:text-blue [&::-webkit-details-marker]:hidden"
					>
						{faq.question}
						<Plus
							class="mt-0.5 h-6 w-6 shrink-0 transition-transform group-open:rotate-45 motion-reduce:transition-none"
							aria-hidden="true"
						/>
					</summary>
					<div data-panel class="overflow-hidden">
						<p class="max-w-xl pb-7 leading-relaxed text-ink-soft">{faq.answer}</p>
					</div>
				</details>
			{/each}
		</div>
	</SplitSection>
</div>
