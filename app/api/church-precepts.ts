import type { ApiClient } from "../http/client";
import type { TextResource } from "./resource-lists";

export function createChurchPreceptsService(apiClient: ApiClient) {
	return {
		async list(path: string, signal: AbortSignal): Promise<TextResource[]> {
			const response = await apiClient.getJson<{
				data: TextResource[];
			}>(path, signal);

			return response.data.map(({ id, text }) => ({ id, text }));
		},
	};
}

export function createChurchPreceptQuestionsService(apiClient: ApiClient) {
	return {
		async listForChurchPrecept(
			path: string,
			id: number,
			signal: AbortSignal,
		): Promise<TextResource[]> {
			const response = await apiClient.getJson<{
				data: TextResource[];
			}>(`${path}/${id}/questions`, signal);

			return response.data.map(({ id, text }) => ({ id, text }));
		},
	};
}

export type ChurchPreceptsService = ReturnType<
	typeof createChurchPreceptsService
>;

export type ChurchPreceptQuestionsService = ReturnType<
	typeof createChurchPreceptQuestionsService
>;
