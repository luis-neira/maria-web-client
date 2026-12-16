import type {
	ExaminationCatalogResource,
	ExaminationCatalogService,
} from "../../services/examination-catalog";

export type Question = { key: string; text: string };

export type Section = {
	key: string;
	title: string;
	citation?: string;
	questions: Question[];
};

export type ExaminationContent = Section[];

export type CatalogEntry = ExaminationCatalogResource & {
	key: string;
};

export type ExaminationLoader = (
	path: string,
	signal: AbortSignal,
) => Promise<ExaminationContent>;

export function createExaminationData({
	examinationCatalogService,
	loaders,
}: {
	examinationCatalogService: ExaminationCatalogService;
	loaders: Record<CatalogEntry["resourceType"], ExaminationLoader>;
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

	function loadExamination(
		entry: CatalogEntry,
		signal: AbortSignal,
	): Promise<ExaminationContent> {
		return loaders[entry.resourceType](entry.path, signal);
	}

	return { loadExaminationCatalog, loadExamination };
}
