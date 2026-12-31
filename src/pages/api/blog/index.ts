import { getCollection } from "astro:content";
import { featureFlags } from "@config/featureFlag/featureFlag.json";
import { jsonRoute, parseEntry } from "@util/api";
import { isPublished } from "@util/collections";
import { PostSchema } from "types/articles";

export const GET = jsonRoute({
	enabled: featureFlags.showBlog,
	name: "blog posts",
	load: async () =>
		(await getCollection("blog"))
			.filter(isPublished)
			.map((post) => parseEntry(PostSchema, post.id, post)),
});
