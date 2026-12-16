import { createApiClient } from "../http/client";

type Form = { links: { rel: string; href: string }[] };

export const orderOfPenanceService = {
	async get(
		path: string,
		signal: AbortSignal,
	): Promise<{ prepQuestionsPath: string; gospelSayingsPath: string }> {
		const form = await createApiClient(path).getJson<Form>(signal);
		return {
			prepQuestionsPath: (
				form.links.find((link) => link.rel === "prep-questions") as {
					href: string;
				}
			).href,
			gospelSayingsPath: (
				form.links.find((link) => link.rel === "gospel-sayings") as {
					href: string;
				}
			).href,
		};
	},
};
