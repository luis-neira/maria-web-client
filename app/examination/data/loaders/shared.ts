import type { TextResource } from "../../../services/resource-lists";
import type { ExaminationContent, Question, Section } from "../content";

export function questions(path: string, items: TextResource[]): Question[] {
	return items.map((item) => ({
		key: `${path}/${item.id}`,
		text: item.text,
	}));
}

type SectionResource = { id: number; title: string; citation?: string };
export async function sections(
	path: string,
	items: SectionResource[],
	listQuestions: (
		path: string,
		id: number,
		signal: AbortSignal,
	) => Promise<TextResource[]>,
	signal: AbortSignal,
): Promise<Section[]> {
	return Promise.all(
		items.map(async (item) => {
			const key = `${path}/${item.id}`;

			return {
				key,
				title: item.title,
				...(item.citation === undefined ? {} : { citation: item.citation }),
				questions: questions(
					`${key}/questions`,
					await listQuestions(path, item.id, signal),
				),
			};
		}),
	);
}

export function content(sections: Section[]): ExaminationContent {
	return sections.length > 0
		? { kind: "sectioned", sections }
		: { kind: "sectionless", questions: [] };
}
