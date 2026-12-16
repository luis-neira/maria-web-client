import { createApiClient } from "../http/client";
import type { TextResource } from "./resource-lists";

export const commandmentsService = {
	async list(path: string, signal: AbortSignal): Promise<TextResource[]> {
		const response = await createApiClient(path).getJson<{
			data: { number: number; text: string }[];
		}>(signal);
		return response.data.map(({ number, text }) => ({ id: number, text }));
	},
};
export const commandmentQuestionsService = {
	async listForCommandment(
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
