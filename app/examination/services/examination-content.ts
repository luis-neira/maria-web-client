import type { CatalogEntry } from "./examination-catalog";

export type Question = { key: string; text: string };
export type Section = {
	key: string;
	title: string;
	citation?: string;
	questions: Question[];
};
export type ExaminationContent = Section[];
export type ExaminationContentApi = (
	path: string,
	signal: AbortSignal,
) => Promise<ExaminationContent>;

export function createExaminationContentService({
	services,
}: {
	services: Record<CatalogEntry["resourceType"], ExaminationContentApi>;
}) {
	function loadExamination(
		entry: CatalogEntry,
		signal: AbortSignal,
	): Promise<ExaminationContent> {
		return services[entry.resourceType](entry.path, signal);
	}
	return { loadExamination };
}
