import { createApiClient } from "../http/client";

export type ResourceType =
	| "commandments"
	| "church-precepts"
	| "order-of-penance"
	| "social-teaching-themes"
	| "state-of-life-examination";
export type ExaminationCatalogResource = {
	resourceType: ResourceType;
	path: string;
	title: string;
};

export const examinationCatalogService = {
	async listForStateOfLife(
		key: string,
		signal: AbortSignal,
	): Promise<ExaminationCatalogResource[]> {
		const response = await createApiClient(
			`/api/states-of-life/${encodeURIComponent(key)}/examination-catalog`,
		).getJson<{ data: ExaminationCatalogResource[] }>(signal);

		return response.data.map(({ resourceType, path, title }) => ({
			resourceType,
			path,
			title,
		}));
	},
};
