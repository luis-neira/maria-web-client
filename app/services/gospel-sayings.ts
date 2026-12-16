import { createApiClient } from "../http/client";
import type { TextResource } from "./resource-lists";

type GospelSaying = TextResource & { citation: string };

export const gospelSayingsService = {
	async list(path: string, signal: AbortSignal): Promise<GospelSaying[]> {
		const response = await createApiClient(path).getJson<{
			data: GospelSaying[];
		}>(signal);

		return response.data.map(({ id, text, citation }) => ({
			id,
			text,
			citation,
		}));
	},
};
