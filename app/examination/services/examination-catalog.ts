import type {
	ExaminationCatalogResource,
	ExaminationCatalogService,
} from "../../api/examination-catalog";

export type CatalogEntry = ExaminationCatalogResource & { key: string };

export function createExaminationCatalog({
	examinationCatalogService,
}: {
	examinationCatalogService: ExaminationCatalogService;
}) {
	async function loadExaminationCatalog(
		stateOfLifeKey: string,
		signal: AbortSignal,
	): Promise<CatalogEntry[]> {
		const items = await examinationCatalogService.listForStateOfLife(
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
