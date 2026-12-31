import { type CollectionEntry, getCollection } from "astro:content";

type Post = CollectionEntry<"blog">;
type Project = CollectionEntry<"projects">;

export const POSTS_PER_PAGE = 9;
export const TAG_POSTS_PER_PAGE = 10;

export const isPublished = ({ data }: Post) => !data.draft && !data.archived;
export const isArchived = ({ data }: Post) => !data.draft && data.archived;

const newestFirst = (a: Post, b: Post) =>
	b.data.pubDate.valueOf() - a.data.pubDate.valueOf();

export const getPublishedPosts = async () =>
	(await getCollection("blog")).filter(isPublished).sort(newestFirst);

export const getArchivedPosts = async () =>
	(await getCollection("blog")).filter(isArchived).sort(newestFirst);

export async function getRankedProjects() {
	const rank = (p: Project) =>
		Number.parseInt(p.data.ProjectRanking ?? "9999", 10);
	return (await getCollection("projects"))
		.filter((project) => !project.data.draft)
		.sort((a, b) => rank(a) - rank(b));
}

export function countTags(posts: Post[]): [tag: string, count: number][] {
	const counts = new Map<string, number>();
	for (const post of posts) {
		for (const tag of post.data.tags ?? []) {
			counts.set(tag, (counts.get(tag) ?? 0) + 1);
		}
	}
	return [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}
