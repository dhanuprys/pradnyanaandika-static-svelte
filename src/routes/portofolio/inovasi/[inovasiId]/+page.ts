import { error } from '@sveltejs/kit';
import { getInovasiById } from '$cms';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	try {
		return { inovasi: await getInovasiById(params.inovasiId) };
	} catch {
		error(404, `Inovasi not found: ${params.inovasiId}`);
	}
};
