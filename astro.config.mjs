import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import vercel from "@astrojs/vercel";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "astro/config";
import icon from "astro-icon";
import mermaid from "astro-mermaid";
import { remarkReadingTime } from "./remark-reading-time.mjs";

const blogLastmod = new Map();

/** Reads each post's date for the sitemap. Must come before `sitemap()`. */
const blogDates = {
	name: "blog-dates",
	hooks: {
		"astro:build:done": async ({ collections }) => {
			const posts = await collections.entries("blog", { content: false });
			for (const { id, data } of posts) {
				const date = new Date(data.updatedDate ?? data.pubDate);
				blogLastmod.set(`/blog/${id}/`, date.toISOString());
			}
		},
	},
};

function tagReactIslands() {
	const reactModule = /\/src\/components\/.+\.(tsx|jsx)$/;
	return {
		name: "tag-react-islands",
		enforce: "post",
		transform(code, id) {
			if (this.environment?.config.consumer !== "server") return;
			if (!reactModule.test(id) || !/export default|as default/.test(code)) {
				return;
			}
			return `${code}
import * as __self from ${JSON.stringify(id)};
{
	const c = __self.default;
	if (c && (typeof c === "function" || typeof c === "object")) {
		c[Symbol.for("astro:renderer")] = "@astrojs/react";
	}
}
`;
		},
	};
}

export default defineConfig({
	site: "https://www.rafay99.com",
	trailingSlash: "always",
	output: "server",
	image: {
		remotePatterns: [
			{ protocol: "https", hostname: "7huqjqx8yo.ufs.sh" },
			{ protocol: "https", hostname: "utfs.io" },
		],
	},
	build: {
		concurrency: 50,
		format: "directory",
	},
	prefetch: {
		prefetchAll: false,
	},
	markdown: {
		syntaxHighlight: {
			excludeLangs: ["mermaid"],
		},
		processor: unified({
			remarkPlugins: [remarkReadingTime],
		}),
		shikiConfig: {
			theme: "tokyo-night",
			defaultColor: false,
			langAlias: {
				cjs: "javascript",
			},
			wrap: false,
			transformers: [],
		},
	},

	redirects: {
		"/snaprescue.sh": "/downloads/scripts/snaprescue.sh",
		"/MSBridge": "https://github.com/rafay99-epic/MSBridge",
		"/Meaning-Mate-APK": "/downloads/app/meaning_mate/Meaning-Mate-APK.apk",
		"/MSBridge-APK":
			"https://github.com/rafay99-epic/MSBridge/releases/download/7.5/app-release.apk",
		"/MSBridge-beta": "https://github.com/rafay99-epic/MSBridge/releases",
		"/SimpleThread-APK": "/downloads/app/SimpleThread/simple_thread.apk",
		"/MeetTime-APK": "/downloads/app/meet_time/MeetTime.apk",
	},

	security: {
		checkOrigin: true,
	},
	experimental: {
		// Gives `blogDates` the blog collection once the build is done.
		collectionMetadata: true,
	},
	integrations: [
		mermaid({
			theme: "base",
			autoTheme: false,
			mermaidConfig: {
				themeVariables: {
					primaryColor: "#7aa2f7",
					primaryTextColor: "#c0caf5",
					primaryBorderColor: "#7aa2f7",
					lineColor: "#7aa2f7",
					secondaryColor: "#bb9af7",
					tertiaryColor: "#565f89",
					background: "#1a1b26",
					mainBkg: "#24283b",
					secondaryBkg: "#414868",
					tertiaryBkg: "#565f89",
					secondaryTextColor: "#a9b1d6",
					tertiaryTextColor: "#9aa5ce",
					secondaryBorderColor: "#bb9af7",
					tertiaryBorderColor: "#565f89",
					noteBkgColor: "#24283b",
					noteTextColor: "#c0caf5",
					noteBorderColor: "#7aa2f7",
					darkMode: "true",
					fontFamily: "Geist Variable, system-ui, sans-serif",
					fontSize: "16px",
				},
				flowchart: { htmlLabels: true, curve: "basis", useMaxWidth: true },
				sequence: {
					useMaxWidth: true,
					actorFontSize: 16,
					noteFontSize: 16,
					messageFontSize: 16,
				},
			},
		}),
		mdx({}),
		blogDates,
		sitemap({
			filter: (page) =>
				!page.includes("/blog/archive/") &&
				!page.includes("/access-denied") &&
				!page.match(/\/(blog|tag)\/page\/\d+/),
			serialize(item) {
				const lastmod = blogLastmod.get(new URL(item.url).pathname);
				if (lastmod) item.lastmod = lastmod;
				return item;
			},
		}),
		react({
			experimentalDisableStreaming: true,
			include: ["**/ReactComponent/**", "**/*.{jsx,tsx}"],
			compiler: true,
		}),
		icon(),
	],
	adapter: vercel({
		webAnalytics: {
			enabled: true,
		},
		maxDuration: 3,
		imageService: false,
		isr: true,
	}),
	vite: {
		plugins: [tailwindcss(), tagReactIslands()],
		build: {
			cssMinify: true,
			chunkSizeWarningLimit: 2500,
			rolldownOptions: {
				onwarn(warning, warn) {
					if (
						(warning.code === "MODULE_LEVEL_DIRECTIVE" &&
							warning.message?.includes("astro:head-inject")) ||
						warning.code === "EMPTY_BUNDLE" ||
						warning.code === "CIRCULAR_DEPENDENCY" ||
						warning.message?.includes("Generated an empty chunk") ||
						warning.message?.includes("Circular chunk")
					) {
						return;
					}
					warn(warning);
				},
			},
		},
		ssr: {
			noExternal: ["@astrojs/*"],
		},
		optimizeDeps: {
			exclude: ["sharp"],
		},
		resolve: {
			dedupe: ["react", "react-dom"],
			alias: {
				"@components": "/src/components",
				"@astro": "/src/components/AstroComponent",
				"@react": "/src/components/ReactComponent",
				"@content": "/src/content",
				"@layouts": "/src/layouts",
				"@pages": "/src/pages",
				"@styles": "/src/styles",
				"@types": "/src/types",
				"@util": "/src/util",
				"@config": "/src/config",
				"@hooks": "/src/hooks",
			},
		},
	},
});
