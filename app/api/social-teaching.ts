import type { ApiClient } from "../http/client";
import type { TextResource, TitledResource } from "./resource-lists";

export function createSocialTeachingThemesService(apiClient: ApiClient) {
	return {
		async list(path: string, signal: AbortSignal): Promise<TitledResource[]> {
			const response = await apiClient.getJson<{
				data: TitledResource[];
			}>(path, signal);

			return response.data.map(({ id, title }) => ({ id, title }));
		},
	};
}

export function createSocialTeachingQuestionsService(apiClient: ApiClient) {
	return {
		async listForTheme(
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

export type SocialTeachingThemesService = ReturnType<
	typeof createSocialTeachingThemesService
>;

export type SocialTeachingQuestionsService = ReturnType<
	typeof createSocialTeachingQuestionsService
>;
