import { createApiClient } from "../http/client";
import type { TextResource, TitledResource } from "./resource-lists";

export const socialTeachingThemesService = {
	async list(path: string, signal: AbortSignal): Promise<TitledResource[]> {
		const response = await createApiClient(path).getJson<{
			data: TitledResource[];
		}>(signal);

		return response.data.map(({ id, title }) => ({ id, title }));
	},
};
export const socialTeachingQuestionsService = {
	async listForTheme(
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
