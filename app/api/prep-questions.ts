import type { ApiClient } from "../http/client";
import type { TextResource } from "./resource-lists";

export function createPrepQuestionsService(apiClient: ApiClient) {
	return {
		async list(path: string, signal: AbortSignal): Promise<TextResource[]> {
			const response = await apiClient.getJson<{
				data: TextResource[];
			}>(path, signal);

			return response.data.map(({ id, text }) => ({ id, text }));
		},
	};
}

export type PrepQuestionsService = ReturnType<
	typeof createPrepQuestionsService
>;
