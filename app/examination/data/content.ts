import {
	churchPreceptQuestionsService,
	churchPreceptsService,
} from "../../services/church-precepts";
import {
	commandmentQuestionsService,
	commandmentsService,
} from "../../services/commandments";
import { dutiesService, dutyQuestionsService } from "../../services/duties";
import {
	type ExaminationCatalogResource,
	examinationCatalogService,
} from "../../services/examination-catalog";
import { gospelSayingQuestionsService } from "../../services/gospel-saying-questions";
import { gospelSayingsService } from "../../services/gospel-sayings";
import { orderOfPenanceService } from "../../services/order-of-penance";
import { prepQuestionsService } from "../../services/prep-questions";
import type { TextResource } from "../../services/resource-lists";
import {
	socialTeachingQuestionsService,
	socialTeachingThemesService,
} from "../../services/social-teaching";
import { stateOfLifeExaminationService } from "../../services/state-of-life-examination";

export type Question = { key: string; text: string };
export type Section = {
	key: string;
	title: string;
	citation?: string;
	questions: Question[];
};
export type ExaminationContent =
	| { kind: "sectioned"; sections: Section[] }
	| { kind: "sectionless"; questions: Question[] };
export type CatalogEntry = ExaminationCatalogResource & { key: string };

export async function loadExaminationCatalog(
	stateOfLifeKey: string,
	signal: AbortSignal,
): Promise<CatalogEntry[]> {
	return (
		await examinationCatalogService.listForStateOfLife(stateOfLifeKey, signal)
	).map((item) => ({
		...item,
		key: `${item.resourceType}:${item.path}`,
	}));
}

function questions(path: string, items: TextResource[]): Question[] {
	return items.map((item) => ({ key: `${path}/${item.id}`, text: item.text }));
}

type SectionResource = { id: number; title: string; citation?: string };
async function sections(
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

const resourceLoaders: Record<
	CatalogEntry["resourceType"],
	(path: string, signal: AbortSignal) => Promise<Section[]>
> = {
	async commandments(path, signal) {
		const items = await commandmentsService.list(path, signal);
		return sections(
			path,
			items.map((item) => ({ id: item.id, title: item.text })),
			commandmentQuestionsService.listForCommandment,
			signal,
		);
	},
	async "church-precepts"(path, signal) {
		const items = await churchPreceptsService.list(path, signal);
		return sections(
			path,
			items.map((item) => ({ id: item.id, title: item.text })),
			churchPreceptQuestionsService.listForChurchPrecept,
			signal,
		);
	},
	async "social-teaching-themes"(path, signal) {
		return sections(
			path,
			await socialTeachingThemesService.list(path, signal),
			socialTeachingQuestionsService.listForTheme,
			signal,
		);
	},
	async "order-of-penance"(path, signal) {
		const { prepQuestionsPath, gospelSayingsPath } =
			await orderOfPenanceService.get(path, signal);
		const [prep, gospelSections] = await Promise.all([
			prepQuestionsService.list(prepQuestionsPath, signal),
			gospelSayingsService.list(gospelSayingsPath, signal).then((gospel) =>
				sections(
					gospelSayingsPath,
					gospel.map((item) => ({
						id: item.id,
						title: item.text,
						citation: item.citation,
					})),
					gospelSayingQuestionsService.listForGospelSaying,
					signal,
				),
			),
		]);
		return prep.length > 0 || gospelSections.length > 0
			? [
					{
						key: prepQuestionsPath,
						title: "Introductory questions",
						questions: questions(prepQuestionsPath, prep),
					},
					...gospelSections,
				]
			: [];
	},
	async "state-of-life-examination"(path, signal) {
		await stateOfLifeExaminationService.get(path, signal);
		const duties = await dutiesService.listForExamination(path, signal);
		return sections(
			duties.path,
			duties.items,
			dutyQuestionsService.listForDuty,
			signal,
		);
	},
};

export async function loadExamination(
	entry: CatalogEntry,
	signal: AbortSignal,
): Promise<ExaminationContent> {
	const result = await resourceLoaders[entry.resourceType](entry.path, signal);
	return result.length > 0
		? { kind: "sectioned", sections: result }
		: { kind: "sectionless", questions: [] };
}
