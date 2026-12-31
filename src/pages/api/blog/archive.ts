import { getCollection } from "astro:content";
import { featureFlags } from "@config/featureFlag/featureFlag.json";
import { jsonRoute, parseEntry } from "@util/api";
import { PostSchema } from "types/articles";

export const GET = jsonRoute({
	enabled: featureFlags.showBlog,
	name: "blog posts",
	load: async () =>
		(await getCollection("blog"))
			.filter((post) => !post.data.draft)
			.map((post) => parseEntry(PostSchema, post.id, post)),
});
