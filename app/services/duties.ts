import { createApiClient } from "../http/client";
import type { TextResource, TitledResource } from "./resource-lists";

export const dutiesService = {
	async listForExamination(
		examinationPath: string,
		signal: AbortSignal,
	): Promise<{ path: string; items: TitledResource[] }> {
		const path = `${examinationPath}/duties`;

		const response = await createApiClient(path).getJson<{
			data: TitledResource[];
		}>(signal);

		return {
			path,
			items: response.data.map(({ id, title }) => ({ id, title })),
		};
	},
};
export const dutyQuestionsService = {
	async listForDuty(
		path: string,
		id: number,
		signal: AbortSignal,
	): Promise<TextResource[]> {
		const response = await createApiClient(`${path}/${id}/questions`).getJson<{
			data: TextResource[];
		}>(signal);

		return response.data.map(({ id, text }) => ({ id, text }));
	},
};
