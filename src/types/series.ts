import type { CollectionEntry } from "astro:content";

export interface SeriesMeta {
	slug: string;
	title: string;
	postCount: number;
	latestDate: Date;
	tags: string[];
	description: string;
	heroImage: string | undefined;
}

export type SeriesPost = CollectionEntry<"blog"> & {
	data: CollectionEntry<"blog">["data"] & {
		series: string;
		seriesPart: number;
	};
};

export interface SeriesContext {
	readonly name: string;
	readonly slug: string;
	readonly posts: ReadonlyArray<SeriesPost>;
	readonly totalParts: number;
	readonly currentIndex: number;
}
