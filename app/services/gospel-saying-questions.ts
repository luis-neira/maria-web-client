import { createApiClient } from "../http/client";
import type { TextResource } from "./resource-lists";

export const gospelSayingQuestionsService = {
	async listForGospelSaying(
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
