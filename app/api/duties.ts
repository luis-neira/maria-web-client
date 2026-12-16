import type { ApiClient } from "../http/client";
import type { TextResource, TitledResource } from "./resource-lists";

export function createDutiesService(apiClient: ApiClient) {
	return {
		async listForExamination(
			examinationPath: string,
			signal: AbortSignal,
		): Promise<{ path: string; items: TitledResource[] }> {
			const path = `${examinationPath}/duties`;

			const response = await apiClient.getJson<{
				data: TitledResource[];
			}>(path, signal);

			return {
				path,
				items: response.data.map(({ id, title }) => ({ id, title })),
			};
		},
	};
}
export function createDutyQuestionsService(apiClient: ApiClient) {
	return {
		async listForDuty(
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

export type DutiesService = ReturnType<typeof createDutiesService>;

export type DutyQuestionsService = ReturnType<
	typeof createDutyQuestionsService
>;
