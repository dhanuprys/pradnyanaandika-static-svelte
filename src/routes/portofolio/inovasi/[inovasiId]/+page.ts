import { error } from '@sveltejs/kit';
import { getAllInovasi, getInovasiById } from '$cms';
import type { EntryGenerator, PageLoad } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => getAllInovasi().map(({ id }) => ({ inovasiId: id }));

export const load: PageLoad = async ({ params }) => {
	try {
		return { inovasi: await getInovasiById(params.inovasiId) };
	} catch {
		error(404, `Inovasi not found: ${params.inovasiId}`);
	}
};
