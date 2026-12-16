import { createApiClient } from "../http/client";

export type CatalogOption = { key: string; title: string };

const ENDPOINT = "/api/state-of-life-categories";

export const stateOfLifeCategoriesService = {
	async list(signal: AbortSignal): Promise<CatalogOption[]> {
		const response = await createApiClient(ENDPOINT).getJson<{
			data: CatalogOption[];
		}>(signal);

		return response.data;
	},
};
