import rss from "@astrojs/rss";
import authorConfig from "@config/siteConfig/info.json";
import { getPublishedPosts } from "@util/collections";

export async function GET(context) {
	const posts = await getPublishedPosts();

	return rss({
		stylesheet: "/rss/stylesheet.xsl",

		title: authorConfig.SiteName,
		description: authorConfig.SiteDescription,
		site: context.site,
		items: posts.map((post) => {
			const baseUrl = context.site;
			const imageUrl = post.data.heroImage
				? new URL(post.data.heroImage, baseUrl).href
				: null;

			return {
				title: post.data.title,
				description: post.data.description,
				pubDate: post.data.pubDate,
				link: `/blog/${post.id}/`,
				author: post.data.authorName,
				...(imageUrl && {
					enclosure: {
						url: imageUrl,
						length: 0,
						type: "image/webp",
					},
				}),
			};
		}),
	});
}
