import { getAllPosts } from '$cms';
import { absoluteUrl, SITE_CONFIG } from '$cms/site';

export const prerender = true;

const escapeXml = (text: string) =>
	text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function GET() {
	const posts = (await getAllPosts()).filter((post) => !post.metadata.noindex);

	const items = posts
		.map(({ slug, metadata }) => {
			const url = absoluteUrl(`/blogs/${slug}`);
			return `
		<item>
			<title>${escapeXml(metadata.title)}</title>
			<description>${escapeXml(metadata.description)}</description>
			<link>${url}</link>
			<guid isPermaLink="true">${url}</guid>
			<pubDate>${new Date(metadata.date).toUTCString()}</pubDate>
			<dc:creator>${escapeXml(SITE_CONFIG.author.shortName)}</dc:creator>
			${metadata.tags.map((tag) => `<category>${escapeXml(tag)}</category>`).join('')}
		</item>`;
		})
		.join('');

	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
	<channel>
		<title>Tulisan ${escapeXml(SITE_CONFIG.author.shortName)}</title>
		<description>Panduan penelitian, analisis data, penulisan ilmiah, dan teknologi pembelajaran.</description>
		<link>${absoluteUrl('/blogs')}</link>
		<atom:link href="${absoluteUrl('/rss.xml')}" rel="self" type="application/rss+xml" />
		<language>id</language>${items}
	</channel>
</rss>
`,
		{ headers: { 'Content-Type': 'application/rss+xml' } }
	);
}
