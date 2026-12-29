import { getAllInovasi, getAllPosts, getAllProducts } from '$cms';
import { absoluteUrl } from '$cms/site';

export const prerender = true;

const PAGES = ['/', '/about', '/portofolio', '/store', '/blogs', '/contact'];

export async function GET() {
	const [posts, products] = await Promise.all([getAllPosts(), getAllProducts()]);

	const entries: { path: string; updated?: string }[] = [
		...PAGES.map((path) => ({ path })),
		...posts
			.filter((post) => !post.metadata.noindex)
			.map((post) => ({
				path: `/blogs/${post.slug}`,
				updated: post.metadata.updated ?? post.metadata.date
			})),
		...products.map((product) => ({ path: `/store/${product.id}` })),
		...getAllInovasi().map((item) => ({ path: `/portofolio/inovasi/${item.id}` }))
	];

	// Google ignores priority and changefreq, so only real dates are listed
	const urls = entries
		.map(
			({ path, updated }) =>
				`\t<url><loc>${absoluteUrl(path)}</loc>${updated ? `<lastmod>${updated}</lastmod>` : ''}</url>`
		)
		.join('\n');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`,
		{ headers: { 'Content-Type': 'application/xml' } }
	);
}
