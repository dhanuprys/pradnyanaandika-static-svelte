<script lang="ts">
	import type { Snippet } from 'svelte';
	import { ArrowLeft } from '@lucide/svelte';

	let { href, children }: { href: string; children: Snippet } = $props();
</script>

<!-- eslint-disable svelte/no-navigation-without-resolve -->
<a
	{href}
	class="mt-6 -mb-6 inline-flex min-h-11 items-center gap-2 text-ink-soft transition-colors hover:text-ink lg:-mb-10"
>
	<ArrowLeft class="h-5 w-5" aria-hidden="true" />
	{@render children()}
</a>
