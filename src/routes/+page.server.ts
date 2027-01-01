import { getFeed } from '$lib/bsky';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ fetch }) => {
	return {
		posts: await getFeed('ohlisek.bsky.social', fetch)
	};
};
