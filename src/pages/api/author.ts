import { FeatureFlagsApi } from "@config/featureFlag/featureFlag.json";
import authorConfig from "@config/siteConfig/info.json";
import { jsonRoute } from "@util/api";

export const GET = jsonRoute({
	enabled: FeatureFlagsApi.enableauthorInfoAPI,
	name: "author data",
	load: () => ({ author: authorConfig }),
});
