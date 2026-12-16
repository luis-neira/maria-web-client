import type { createGospelSayingQuestionsService } from "../../../services/gospel-saying-questions";
import type { createGospelSayingsService } from "../../../services/gospel-sayings";
import type { createOrderOfPenanceService } from "../../../services/order-of-penance";
import type { createPrepQuestionsService } from "../../../services/prep-questions";
import type { ExaminationLoader } from "../content";
import { content, questions, sections } from "./shared";

export function createOrderOfPenanceLoader({
	orderOfPenanceService,
	prepQuestionsService,
	gospelSayingsService,
	gospelSayingQuestionsService,
}: {
	orderOfPenanceService: ReturnType<typeof createOrderOfPenanceService>;
	prepQuestionsService: ReturnType<typeof createPrepQuestionsService>;
	gospelSayingsService: ReturnType<typeof createGospelSayingsService>;
	gospelSayingQuestionsService: ReturnType<
		typeof createGospelSayingQuestionsService
	>;
}): ExaminationLoader {
	return async (path, signal) => {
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

		return content(
			prep.length > 0 || gospelSections.length > 0
				? [
						{
							key: prepQuestionsPath,
							title: "Introductory questions",
							questions: questions(prepQuestionsPath, prep),
						},
						...gospelSections,
					]
				: [],
		);
	};
}
