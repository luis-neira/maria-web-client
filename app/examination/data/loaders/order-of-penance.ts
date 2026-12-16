import type { GospelSayingQuestionsService } from "../../../services/gospel-saying-questions";
import type { GospelSayingsService } from "../../../services/gospel-sayings";
import type { OrderOfPenanceService } from "../../../services/order-of-penance";
import type { PrepQuestionsService } from "../../../services/prep-questions";
import type { ExaminationLoader } from "../content";

export function createOrderOfPenanceLoader({
	orderOfPenanceService,
	prepQuestionsService,
	gospelSayingsService,
	gospelSayingQuestionsService,
}: {
	orderOfPenanceService: OrderOfPenanceService;
	prepQuestionsService: PrepQuestionsService;
	gospelSayingsService: GospelSayingsService;
	gospelSayingQuestionsService: GospelSayingQuestionsService;
}): ExaminationLoader {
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
