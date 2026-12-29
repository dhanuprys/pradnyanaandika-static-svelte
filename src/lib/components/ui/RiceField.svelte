<script lang="ts">
	import { prefersReducedMotion } from 'svelte/motion';
	import { createRiceField, type RiceField } from '$lib/canvas/rice-field';
	import Button from '$lib/components/ui/Button.svelte';
	import { reveal } from '$lib/motion';

	let field: RiceField | undefined;
	let isFull = $state(false);

	function mountField(canvas: HTMLCanvasElement) {
		const current = createRiceField(canvas, {
			reducedMotion: prefersReducedMotion.current,
			onFullChange: (value) => (isFull = value)
		});
		field = current;
		return () => {
			current.destroy();
			field = undefined;
		};
	}
</script>

<section aria-labelledby="filosofi">
	<div class="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
		<div class="grid gap-8 lg:grid-cols-2 lg:gap-16">
			<h2
				{@attach reveal}
				data-motion
				id="filosofi"
				class="max-w-lg text-4xl leading-tight font-medium tracking-[-0.03em] sm:text-5xl"
			>
				Mendidik seperti menumbuhkan padi
			</h2>
			<div {@attach reveal} data-motion class="max-w-xl">
				<p class="text-xl leading-relaxed">
					Ki Hajar Dewantara mengibaratkan pendidik sebagai petani. Petani tidak bisa mengubah padi
					menjadi jagung, tetapi bisa merawatnya agar tumbuh sebaik mungkin.
				</p>
				<p class="mt-4 leading-relaxed text-ink-soft">
					Begitu pula teknologi dalam pembelajaran: membantu guru menuntun setiap siswa sesuai
					kecepatannya sendiri. Dan seperti padi, makin berisi, makin merunduk.
				</p>
				<div class="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
					<Button
						variant="secondary"
						onclick={() => (isFull ? field?.replant() : field?.growAll())}
					>
						{isFull ? 'Tanam ulang' : 'Tumbuhkan semua'}
					</Button>
					{#if !isFull}
						<p class="text-ink-soft">
							<span class="pointer-coarse:hidden">atau gerakkan kursor di atas sawah</span>
							<span class="hidden pointer-coarse:inline">atau usap sawah dengan jari</span>
						</p>
					{/if}
				</div>
			</div>
		</div>
	</div>
	<!-- Vertical swipes still scroll the page; horizontal ones tend the field -->
	<div
		class="mt-6"
		role="img"
		aria-label="Ilustrasi sawah: setiap benih tumbuh dengan kecepatannya sendiri, lalu merunduk ketika berisi."
	>
		<canvas
			{@attach mountField}
			class="block h-[24rem] w-full touch-pan-y sm:h-[30rem] lg:h-[36rem]"
		></canvas>
	</div>
</section>
