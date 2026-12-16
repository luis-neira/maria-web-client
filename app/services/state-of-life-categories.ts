import type { ApiClient } from "../http/client";

export type CatalogOption = { key: string; title: string };

const ENDPOINT = "/api/state-of-life-categories";

export function createStateOfLifeCategoriesService(apiClient: ApiClient) {
	return {
		async list(signal: AbortSignal): Promise<CatalogOption[]> {
			const response = await apiClient.getJson<{
				data: CatalogOption[];
			}>(ENDPOINT, signal);

			return response.data;
		},
	};
}

export type StateOfLifeCategoriesService = ReturnType<
	typeof createStateOfLifeCategoriesService
>;
