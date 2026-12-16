import type { CatalogEntry } from "./examination-catalog";

export type Question = { key: string; text: string };
export type Section = {
	key: string;
	title: string;
	citation?: string;
	questions: Question[];
};
export type ExaminationContent = Section[];
export type ExaminationContentService = (
	path: string,
	signal: AbortSignal,
) => Promise<ExaminationContent>;

export function createExaminationContent({
	services,
}: {
	services: Record<CatalogEntry["resourceType"], ExaminationContentService>;
}) {
	function loadExamination(
		entry: CatalogEntry,
		signal: AbortSignal,
	): Promise<ExaminationContent> {
		return services[entry.resourceType](entry.path, signal);
	}
	return { loadExamination };
}
