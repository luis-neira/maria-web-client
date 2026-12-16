import type {
	CommandmentQuestionsService,
	CommandmentsService,
} from "../../api/commandments";
import type { ExaminationContentService } from "./examination-content";

export function createCommandmentsContentService({
	commandmentsService,
	commandmentQuestionsService,
}: {
	commandmentsService: CommandmentsService;
	commandmentQuestionsService: CommandmentQuestionsService;
}): ExaminationContentService {
	return async (path, signal) => {
		const items = await commandmentsService.list(path, signal);

		const sectionRequests = items.map(async (item) => {
			const key = `${path}/${item.id}`;

			const questionItems =
				await commandmentQuestionsService.listForCommandment(
					path,
					item.id,
					signal,
				);
			return {
				key,
				title: item.text,
				questions: questionItems.map((question) => ({
					key: `${key}/questions/${question.id}`,
					text: question.text,
				})),
			};
		});

		return Promise.all(sectionRequests);
	};
}
