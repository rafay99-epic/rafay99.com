import { createHash } from "node:crypto";
import type { APIRoute } from "astro";
import type { ZodType } from "zod";

const BASE_HEADERS = {
	"Content-Type": "application/json",
	"Access-Control-Allow-Origin": "https://www.rafay99.com",
};

const errorResponse = (status: number, error: string) =>
	new Response(JSON.stringify({ error }), {
		status,
		headers: { ...BASE_HEADERS, "Cache-Control": "no-store, no-cache" },
	});

interface JsonRoute {
	enabled: boolean;
	/** Used in the error bodies, e.g. "Failed to fetch blog posts". */
	name: string;
	load: () => unknown;
}

/** Read-only JSON endpoint behind a feature flag, cached for an hour with an ETag. */
export const jsonRoute =
	({ enabled, name, load }: JsonRoute): APIRoute =>
	async () => {
		if (!enabled) return errorResponse(403, `The ${name} API is disabled`);
		try {
			const body = JSON.stringify(await load());
			return new Response(body, {
				headers: {
					...BASE_HEADERS,
					"Cache-Control": "public, max-age=3600",
					ETag: `"${createHash("sha1").update(body).digest("hex")}"`,
				},
			});
		} catch (error) {
			console.error(`Error fetching ${name}:`, error);
			return errorResponse(500, `Failed to fetch ${name}`);
		}
	};

/** Parses one entry, naming it in the error so the server log points at the file. */
export function parseEntry<T>(schema: ZodType<T>, id: string, value: unknown) {
	const result = schema.safeParse(value);
	if (result.success) return result.data;
	throw new Error(`Invalid entry "${id}"`, { cause: result.error });
}
