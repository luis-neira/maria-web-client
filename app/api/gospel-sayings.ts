import type { ApiClient } from "../http/client";
import type { TextResource } from "./resource-lists";

type GospelSaying = TextResource & { citation: string };

export function createGospelSayingsService(apiClient: ApiClient) {
	return {
		async list(path: string, signal: AbortSignal): Promise<GospelSaying[]> {
			const response = await apiClient.getJson<{
				data: GospelSaying[];
			}>(path, signal);

			return response.data.map(({ id, text, citation }) => ({
				id,
				text,
				citation,
			}));
		},
	};
}

export type GospelSayingsService = ReturnType<
	typeof createGospelSayingsService
>;
