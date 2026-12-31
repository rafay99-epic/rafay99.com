import { getCollection } from "astro:content";
import { featureFlags } from "@config/featureFlag/featureFlag.json";
import { jsonRoute, parseEntry } from "@util/api";
import { ProjectSchema } from "types/ProjectTypes";

export const GET = jsonRoute({
	enabled: featureFlags.showProjects,
	name: "projects",
	load: async () =>
		(await getCollection("projects"))
			.filter((project) => !project.data.draft)
			.map((project) => parseEntry(ProjectSchema, project.id, project)),
});
