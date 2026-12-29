<script lang="ts">
	import avif480 from '$lib/assets/images/portrait/portrait-480.avif';
	import avif720 from '$lib/assets/images/portrait/portrait-720.avif';
	import avif1021 from '$lib/assets/images/portrait/portrait-1021.avif';
	import webp480 from '$lib/assets/images/portrait/portrait-480.webp';
	import webp720 from '$lib/assets/images/portrait/portrait-720.webp';
	import webp1021 from '$lib/assets/images/portrait/portrait-1021.webp';
	import { SITE_CONFIG } from '$cms/site';

	/** `sizes` must match the widths set in `class`, so phones fetch the small file */
	let { sizes, class: className = '' }: { sizes: string; class?: string } = $props();
</script>

<!-- Made from pose.png -->
<picture>
	<source type="image/avif" srcset="{avif480} 480w, {avif720} 720w, {avif1021} 1021w" {sizes} />
	<img
		src={webp720}
		srcset="{webp480} 480w, {webp720} 720w, {webp1021} 1021w"
		{sizes}
		alt={SITE_CONFIG.author.shortName}
		width="1021"
		height="1540"
		fetchpriority="high"
		class={className}
	/>
</picture>
