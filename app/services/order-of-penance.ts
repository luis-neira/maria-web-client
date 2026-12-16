import { createApiClient } from "../http/client";
import { apiPath, record } from "./api-response";

export const orderOfPenanceService = {
	async get(
		path: string,
		signal: AbortSignal,
	): Promise<{ prepQuestionsPath: string; gospelSayingsPath: string }> {
		const form = record(await createApiClient(path).getJson<unknown>(signal));
		if (form.data !== null || !Array.isArray(form.links))
			throw new Error("Invalid Order of Penance form");
		const links = form.links.map(record);
		return {
			prepQuestionsPath: apiPath(
				record(links.find((link) => link.rel === "prep-questions")),
				"href",
			),
			gospelSayingsPath: apiPath(
				record(links.find((link) => link.rel === "gospel-sayings")),
				"href",
			),
		};
	},
};
