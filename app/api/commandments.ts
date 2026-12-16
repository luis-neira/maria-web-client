import type { ApiClient } from "../http/client";
import type { TextResource } from "./resource-lists";

export function createCommandmentsService(apiClient: ApiClient) {
	return {
		async list(path: string, signal: AbortSignal): Promise<TextResource[]> {
			const response = await apiClient.getJson<{
				data: { number: number; text: string }[];
			}>(path, signal);

			return response.data.map(({ number, text }) => ({ id: number, text }));
		},
	};
}

export function createCommandmentQuestionsService(apiClient: ApiClient) {
	return {
		async listForCommandment(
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

export type CommandmentsService = ReturnType<typeof createCommandmentsService>;

export type CommandmentQuestionsService = ReturnType<
	typeof createCommandmentQuestionsService
>;
