import { createApiClient } from "../http/client";
import type { CatalogOption } from "./state-of-life-categories";

export type StateOfLife = CatalogOption & { stateOfLifeCategoryKey: string };

const ENDPOINT = "/api/states-of-life";

export const statesOfLifeService = {
	async list(signal: AbortSignal): Promise<StateOfLife[]> {
		const response = await createApiClient(ENDPOINT).getJson<{
			data: StateOfLife[];
		}>(signal);

		return response.data;
	},
};
