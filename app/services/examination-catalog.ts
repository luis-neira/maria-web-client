import { apiPath, fetchList, record, stringField } from "./api-response";

const resourceTypes = [
	"commandments",
	"church-precepts",
	"order-of-penance",
	"social-teaching-themes",
	"state-of-life-examination",
] as const;
export type ResourceType = (typeof resourceTypes)[number];
export type ExaminationCatalogResource = {
	resourceType: ResourceType;
	path: string;
	title: string;
};

function isResourceType(value: string): value is ResourceType {
	return (resourceTypes as readonly string[]).includes(value);
}

export const examinationCatalogService = {
	async listForStateOfLife(
		key: string,
		signal: AbortSignal,
	): Promise<ExaminationCatalogResource[]> {
		return (
			await fetchList(
				`/api/states-of-life/${encodeURIComponent(key)}/examination-catalog`,
				signal,
			)
		).map((value) => {
			const item = record(value);
			const resourceType = stringField(item, "resourceType");
			if (!isResourceType(resourceType))
				throw new Error(`Unsupported examination resource: ${resourceType}`);
			return {
				resourceType,
				path: apiPath(item, "path"),
				title: stringField(item, "title"),
			};
		});
	},
};
