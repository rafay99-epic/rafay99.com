import type { CollectionEntry } from "astro:content";

/** The slice of a blog post that the search page ships to the browser. */
export type Post = Pick<CollectionEntry<"blog">, "id" | "collection"> & {
	data: Pick<
		CollectionEntry<"blog">["data"],
		| "title"
		| "description"
		| "pubDate"
		| "authorName"
		| "draft"
		| "archived"
		| "tags"
	>;
};
