import type {
	CommandmentQuestionsService,
	CommandmentsService,
} from "../../../services/commandments";
import type { ExaminationLoader } from "../content";

export function createCommandmentsLoader({
	commandmentsService,
	commandmentQuestionsService,
}: {
	commandmentsService: CommandmentsService;
	commandmentQuestionsService: CommandmentQuestionsService;
}): ExaminationLoader {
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
