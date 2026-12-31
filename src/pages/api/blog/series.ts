import { getCollection } from "astro:content";
import { featureFlags } from "@config/featureFlag/featureFlag.json";
import { jsonRoute, parseEntry } from "@util/api";
import { getAllSeriesMeta, getSeriesPosts, groupBySeries } from "@util/series";
import { SeriesMetaSchema } from "types/series";

export const GET = jsonRoute({
	enabled: featureFlags.showBlog && featureFlags.showSeries,
	name: "series data",
	load: async () => {
		const allPosts = await getCollection("blog");
		const grouped = groupBySeries(getSeriesPosts(allPosts));

		return getAllSeriesMeta(allPosts).map((meta) => ({
			...parseEntry(SeriesMetaSchema, meta.slug, meta),
			posts: (grouped.get(meta.slug) ?? []).map((post) => ({
				id: post.id,
				title: post.data.title,
				part: post.data.seriesPart,
				pubDate: post.data.pubDate,
				url: `/blog/${post.id}`,
			})),
		}));
	},
});
