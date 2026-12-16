import { createApiClient } from "../http/client";

export const stateOfLifeExaminationService = {
	async get(path: string, signal: AbortSignal): Promise<{ id: number }> {
		const response = await createApiClient(path).getJson<{
			data: { id: number };
		}>(signal);

		return { id: response.data.id };
	},
};
