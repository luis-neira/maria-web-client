import type { ApiClient } from "../http/client";

export function createStateOfLifeExaminationService(apiClient: ApiClient) {
	return {
		async get(path: string, signal: AbortSignal): Promise<{ id: number }> {
			const response = await apiClient.getJson<{
				data: { id: number };
			}>(path, signal);

			return { id: response.data.id };
		},
	};
}

export type StateOfLifeExaminationService = ReturnType<
	typeof createStateOfLifeExaminationService
>;
