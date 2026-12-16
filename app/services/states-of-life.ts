import type { ApiClient } from "../http/client";
import type { CatalogOption } from "./state-of-life-categories";

export type StateOfLife = CatalogOption & { stateOfLifeCategoryKey: string };

const ENDPOINT = "/api/states-of-life";

export function createStatesOfLifeService(apiClient: ApiClient) {
	return {
		async list(signal: AbortSignal): Promise<StateOfLife[]> {
			const response = await apiClient.getJson<{
				data: StateOfLife[];
			}>(ENDPOINT, signal);

			return response.data;
		},
	};
}

export type StatesOfLifeService = ReturnType<typeof createStatesOfLifeService>;
