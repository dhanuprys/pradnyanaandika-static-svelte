<script lang="ts">
	import type { ProductCategory } from '$cms';

	let { title, category }: { title: string; category?: ProductCategory } = $props();

	const covers: Record<ProductCategory, { cloth: string; label: string }> = {
		modul: { cloth: 'var(--color-cloth)', label: 'Modul' },
		template: { cloth: 'var(--color-cloth-maroon)', label: 'Template' },
		video: { cloth: 'var(--color-cloth-navy)', label: 'Kursus video' },
		webinar: { cloth: 'var(--color-cloth-umber)', label: 'Rekaman webinar' },
		media: { cloth: 'var(--color-cloth-slate)', label: 'Media pembelajaran' }
	};

	const cover = $derived(category ? covers[category] : covers.modul);
	// "E-Modul: Panduan ..." repeats the format already printed on the cover
	const shortTitle = $derived(title.replace(/^[^:]+:\s*/, ''));
</script>

<!-- Decorative: the product name is always printed as text next to the cover -->
<div class="cover" style:--cloth={cover.cloth} aria-hidden="true">
	<div class="face">
		<div class="frame">
			<span class="label">{cover.label}</span>
			<span class="title">{shortTitle}</span>
			<span class="author">I Ketut Andika Pradnyana<br />Andika Academy</span>
		</div>
	</div>
</div>

<style>
	.cover {
		container-type: inline-size;
		width: 100%;
	}

	.face {
		aspect-ratio: 5 / 7;
		padding: 5cqw 5cqw 5cqw 11cqw;
		border-radius: 1px 3px 3px 1px;
		background: linear-gradient(to right, rgb(0 0 0 / 0.28) 0 6cqw, transparent 6cqw);
		background-color: var(--cloth);
		color: var(--color-foil);
		font-family: var(--font-display);
		text-align: center;
	}

	.frame {
		display: flex;
		height: 100%;
		flex-direction: column;
		align-items: center;
		justify-content: space-between;
		padding: 8cqw 5cqw;
		border: 1px solid currentColor;
	}

	.label,
	.author {
		font-size: 5.4cqw;
		line-height: 1.4;
	}

	.title {
		font-size: 10.5cqw;
		font-weight: 600;
		line-height: 1.15;
		text-wrap: balance;
	}

	/* At thumbnail size the text is unreadable, so show only cloth and foil */
	@container (max-width: 110px) {
		.label,
		.author,
		.title {
			display: none;
		}
	}
</style>
