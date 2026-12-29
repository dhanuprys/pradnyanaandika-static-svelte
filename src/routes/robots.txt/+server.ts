import { absoluteUrl } from '$cms/site';

export const prerender = true;

/** Every crawler is welcome, including the ones behind AI answers */
export function GET() {
	return new Response(`User-agent: *\nDisallow:\n\nSitemap: ${absoluteUrl('/sitemap.xml')}\n`, {
		headers: { 'Content-Type': 'text/plain; charset=utf-8' }
	});
}
