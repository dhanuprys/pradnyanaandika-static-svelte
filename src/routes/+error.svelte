<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import Button from '$lib/components/ui/Button.svelte';
	import PageIntro from '$lib/components/ui/PageIntro.svelte';

	const isMissing = $derived(page.status === 404);
	const title = $derived(isMissing ? 'Halaman tidak ditemukan' : 'Terjadi kesalahan');
</script>

<svelte:head>
	<title>{title} | Andika Academy</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<div class="mx-auto w-full max-w-7xl px-4 pb-24 sm:px-6 lg:px-8 lg:pb-32">
	<PageIntro
		{title}
		lead={isMissing
			? 'Alamatnya mungkin salah ketik, atau halamannya sudah dipindahkan.'
			: 'Halaman ini gagal dimuat. Coba muat ulang beberapa saat lagi.'}
	>
		<div class="mt-9 flex flex-wrap items-center gap-4">
			<Button href={resolve('/')}>Kembali ke beranda</Button>
			<Button variant="text" href={resolve('/contact')}>Hubungi Andika</Button>
		</div>
	</PageIntro>
</div>
