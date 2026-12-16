import type { GospelSayingQuestionsService } from "../../api/gospel-saying-questions";
import type { GospelSayingsService } from "../../api/gospel-sayings";
import type { OrderOfPenanceService } from "../../api/order-of-penance";
import type { PrepQuestionsService } from "../../api/prep-questions";
import type { ExaminationContentService } from "./examination-content";

export function createOrderOfPenanceContentService({
	orderOfPenanceService,
	prepQuestionsService,
	gospelSayingsService,
	gospelSayingQuestionsService,
}: {
	orderOfPenanceService: OrderOfPenanceService;
	prepQuestionsService: PrepQuestionsService;
	gospelSayingsService: GospelSayingsService;
	gospelSayingQuestionsService: GospelSayingQuestionsService;
}): ExaminationContentService {
	return async (path, signal) => {
		const { prepQuestionsPath, gospelSayingsPath } =
			await orderOfPenanceService.get(path, signal);

		const [prep, gospelSections] = await Promise.all([
			prepQuestionsService.list(prepQuestionsPath, signal),
			gospelSayingsService.list(gospelSayingsPath, signal).then((gospel) => {
				const sectionRequests = gospel.map(async (item) => {
					const key = `${gospelSayingsPath}/${item.id}`;

					const questionItems =
						await gospelSayingQuestionsService.listForGospelSaying(
							gospelSayingsPath,
							item.id,
							signal,
						);
					return {
						key,
						title: item.text,
						...(item.citation === undefined ? {} : { citation: item.citation }),
						questions: questionItems.map((question) => ({
							key: `${key}/questions/${question.id}`,
							text: question.text,
						})),
					};
				});
				return Promise.all(sectionRequests);
			}),
		]);

		return prep.length > 0 || gospelSections.length > 0
			? [
					{
						key: prepQuestionsPath,
						title: "Introductory questions",
						questions: prep.map((question) => ({
							key: `${prepQuestionsPath}/${question.id}`,
							text: question.text,
						})),
					},
					...gospelSections,
				]
			: [];
	};
}
