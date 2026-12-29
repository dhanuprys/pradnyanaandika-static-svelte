<script lang="ts">
	import ProductDetail from '$lib/components/store/ProductDetail.svelte';
	import SEO from '$lib/components/seo/SEO.svelte';
	import { getProductSchema } from '$cms';
	import { getBreadcrumbSchema } from '$cms/site';
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();
	const product = $derived(data.product);
	const relatedProducts = $derived(data.relatedProducts);
</script>

<SEO
	title={product.name}
	description={product.shortDescription}
	path="/store/{product.id}"
	image={product.images[0]}
	jsonLd={[
		getProductSchema(product),
		getBreadcrumbSchema([
			{ name: 'Store', path: '/store' },
			{ name: product.name, path: `/store/${product.id}` }
		])
	]}
/>

<ProductDetail {product} {relatedProducts} />
