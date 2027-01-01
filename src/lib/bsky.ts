export interface BskyPost {
	text: string;
	createdAt: string;
	url: string;
}

interface BskyFeedResponse {
	feed: {
		reason?: unknown;
		post: {
			uri: string;
			record: {
				text: string;
				createdAt: string;
			};
		};
	}[];
}

export async function getFeed(handle: string, fetchFn: typeof fetch = fetch): Promise<BskyPost[]> {
	const url = `https://public.api.bsky.app/xrpc/app.bsky.feed.getAuthorFeed?actor=${encodeURIComponent(handle)}&limit=10&filter=posts_no_replies`;

	const res = await fetchFn(url);
	if (!res.ok) {
		throw new Error(`Bluesky API error: ${res.status} ${res.statusText}`);
	}

	const { feed }: BskyFeedResponse = await res.json();

	return feed
		.filter(({ reason }) => !reason) // drop reposts
		.map(({ post }) => ({
			text: post.record.text,
			createdAt: post.record.createdAt,
			url: `https://bsky.app/profile/${handle}/post/${post.uri.split('/').pop()}`
		}));
}
