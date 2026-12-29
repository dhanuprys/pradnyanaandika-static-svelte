<script lang="ts">
	import { resolve } from '$app/paths';

	let { title, label = 'Hubungi Andika' }: { title: string; label?: string } = $props();
</script>

<section class="py-24 lg:py-32">
	<div class="rounded-xl bg-ink px-6 py-14 text-white sm:px-12 lg:px-16 lg:py-24">
		<h2
			class="max-w-4xl text-4xl leading-[1.08] font-medium tracking-[-0.03em] sm:text-5xl lg:text-6xl"
		>
			{title}
		</h2>
		<a
			href={resolve('/contact')}
			class="mt-10 inline-flex min-h-12 items-center rounded-lg bg-white px-6 font-medium text-ink transition-colors hover:bg-blue-pale focus-visible:outline-white"
		>
			{label}
		</a>
	</div>
</section>
