<script lang="ts">
	import type { Component } from 'svelte';
	import { onMount } from 'svelte';

	let {
		icon: IconComponent,
		value,
		label,
		class: className = ''
	}: {
		icon: Component;
		value: string;
		label: string;
		class?: string;
	} = $props();

	let containerEl: HTMLElement | undefined = $state();
	let currentCount = $state<number | null>(null);
	let hasAnimated = $state(false);

	const match = $derived(value.match(/^(\d+)(.*)$/));
	const targetNum = $derived(match ? parseInt(match[1], 10) : null);
	const suffix = $derived(match ? match[2] : '');
	const displayValue = $derived(currentCount !== null ? `${currentCount}${suffix}` : value);

	function runCountUp() {
		if (targetNum === null || hasAnimated) return;
		hasAnimated = true;

		if (
			typeof window !== 'undefined' &&
			window.matchMedia('(prefers-reduced-motion: reduce)').matches
		) {
			return;
		}

		const duration = 1200;
		const startTime = performance.now();

		function update(now: number) {
			const elapsed = now - startTime;
			const progress = Math.min(1, elapsed / duration);
			const ease = 1 - Math.pow(1 - progress, 3);
			const current = Math.floor(ease * (targetNum ?? 0));
			currentCount = current;

			if (progress < 1) {
				requestAnimationFrame(update);
			} else {
				currentCount = targetNum;
			}
		}

		requestAnimationFrame(update);
	}

	onMount(() => {
		if (!containerEl || targetNum === null) return;

		const observer = new IntersectionObserver(
			(entries) => {
				if (entries[0].isIntersecting) {
					runCountUp();
					observer.disconnect();
				}
			},
			{ threshold: 0.2 }
		);

		observer.observe(containerEl);

		return () => observer.disconnect();
	});
</script>

<div bind:this={containerEl} class="flex items-center gap-2.5 p-2 sm:gap-4 sm:p-4 {className}">
	<div
		class="flex h-10 w-10 shrink-0 sm:h-12 sm:w-12 items-center justify-center rounded-xl sm:rounded-2xl bg-primary-100 text-primary-600 shadow-2xs transition-transform duration-300 hover:scale-110"
	>
		<IconComponent class="h-5 w-5 sm:h-6 sm:w-6" />
	</div>
	<div class="min-w-0">
		<div class="font-display text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
			{displayValue}
		</div>
		<div class="truncate text-xs sm:text-sm font-medium text-slate-500">{label}</div>
	</div>
</div>
