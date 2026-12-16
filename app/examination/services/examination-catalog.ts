import type {
	ExaminationCatalogApi,
	ExaminationCatalogResource,
} from "@api/examination-catalog";

export type CatalogEntry = ExaminationCatalogResource & { key: string };

export function createExaminationCatalogService({
	examinationCatalogApi,
}: {
	examinationCatalogApi: ExaminationCatalogApi;
}) {
	async function loadExaminationCatalog(
		stateOfLifeKey: string,
		signal: AbortSignal,
	): Promise<CatalogEntry[]> {
		const items = await examinationCatalogApi.listForStateOfLife(
			stateOfLifeKey,
			signal,
		);
		return items.map((item) => ({
			...item,
			key: `${item.resourceType}:${item.path}`,
		}));
	}
	return { loadExaminationCatalog };
}
