import { createApiClient } from "../http/client";
import type { TextResource } from "./resource-lists";

export const prepQuestionsService = {
	async list(path: string, signal: AbortSignal): Promise<TextResource[]> {
		const response = await createApiClient(path).getJson<{
			data: TextResource[];
		}>(signal);

		return response.data.map(({ id, text }) => ({ id, text }));
	},
};
