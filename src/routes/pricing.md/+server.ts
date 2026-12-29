import { absoluteUrl } from '$cms/site';
import pricing from '../../cms/pricing.md?raw';

export const prerender = true;

export function GET() {
	return new Response(pricing.replaceAll('{{SITE_URL}}', absoluteUrl('')), {
		headers: { 'Content-Type': 'text/markdown; charset=utf-8' }
	});
}
