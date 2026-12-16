import type {
	createChurchPreceptQuestionsService,
	createChurchPreceptsService,
} from "../../services/church-precepts";
import type {
	createCommandmentQuestionsService,
	createCommandmentsService,
} from "../../services/commandments";
import type {
	createDutiesService,
	createDutyQuestionsService,
} from "../../services/duties";
import type {
	createExaminationCatalogService,
	ExaminationCatalogResource,
	ResourceType,
} from "../../services/examination-catalog";
import type { createGospelSayingQuestionsService } from "../../services/gospel-saying-questions";
import type { createGospelSayingsService } from "../../services/gospel-sayings";
import type { createOrderOfPenanceService } from "../../services/order-of-penance";
import type { createPrepQuestionsService } from "../../services/prep-questions";
import type { TextResource } from "../../services/resource-lists";
import type {
	createSocialTeachingQuestionsService,
	createSocialTeachingThemesService,
} from "../../services/social-teaching";
import type { createStateOfLifeExaminationService } from "../../services/state-of-life-examination";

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
export type CatalogEntry = Omit<ExaminationCatalogResource, "path"> & {
	key: string;
};

type Services = {
	churchPreceptsService: ReturnType<typeof createChurchPreceptsService>;
	churchPreceptQuestionsService: ReturnType<
		typeof createChurchPreceptQuestionsService
	>;
	prepQuestionsService: ReturnType<typeof createPrepQuestionsService>;
	gospelSayingQuestionsService: ReturnType<
		typeof createGospelSayingQuestionsService
	>;
	orderOfPenanceService: ReturnType<typeof createOrderOfPenanceService>;
	stateOfLifeExaminationService: ReturnType<
		typeof createStateOfLifeExaminationService
	>;
	gospelSayingsService: ReturnType<typeof createGospelSayingsService>;
	socialTeachingThemesService: ReturnType<
		typeof createSocialTeachingThemesService
	>;
	socialTeachingQuestionsService: ReturnType<
		typeof createSocialTeachingQuestionsService
	>;
	dutiesService: ReturnType<typeof createDutiesService>;
	dutyQuestionsService: ReturnType<typeof createDutyQuestionsService>;
	examinationCatalogService: ReturnType<typeof createExaminationCatalogService>;
	commandmentsService: ReturnType<typeof createCommandmentsService>;
	commandmentQuestionsService: ReturnType<
		typeof createCommandmentQuestionsService
	>;
};

export function createExaminationData({
	churchPreceptsService,
	churchPreceptQuestionsService,
	prepQuestionsService,
	gospelSayingQuestionsService,
	orderOfPenanceService,
	stateOfLifeExaminationService,
	gospelSayingsService,
	socialTeachingThemesService,
	socialTeachingQuestionsService,
	dutiesService,
	dutyQuestionsService,
	examinationCatalogService,
	commandmentsService,
	commandmentQuestionsService,
}: Services) {
	const catalogs = new Map<string, Map<ResourceType, string>>();
	const latest = new Map<string, number>();

	async function loadExaminationCatalog(
		stateOfLifeKey: string,
		signal: AbortSignal,
	): Promise<CatalogEntry[]> {
		const version = (latest.get(stateOfLifeKey) ?? 0) + 1;
		latest.set(stateOfLifeKey, version);
		const items = await examinationCatalogService.listForStateOfLife(
			stateOfLifeKey,
			signal,
		);
		if (signal.aborted || latest.get(stateOfLifeKey) !== version) {
			throw new Error("Catalog request was superseded");
		}
		catalogs.set(
			stateOfLifeKey,
			new Map(items.map(({ resourceType, path }) => [resourceType, path])),
		);
		return items.map(({ resourceType, path, title }) => ({
			resourceType,
			title,
			key: `${resourceType}:${path}`,
		}));
	}

	function questions(path: string, items: TextResource[]): Question[] {
		return items.map((item) => ({
			key: `${path}/${item.id}`,
			text: item.text,
		}));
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

	async function loadExamination(
		stateOfLifeKey: string,
		resourceType: ResourceType,
		signal: AbortSignal,
	): Promise<ExaminationContent> {
		const path = catalogs.get(stateOfLifeKey)?.get(resourceType);
		if (path === undefined)
			throw new Error("Examination is absent from the loaded catalog");
		const result = await resourceLoaders[resourceType](path, signal);
		return result.length > 0
			? { kind: "sectioned", sections: result }
			: { kind: "sectionless", questions: [] };
	}

	return { loadExaminationCatalog, loadExamination };
}
