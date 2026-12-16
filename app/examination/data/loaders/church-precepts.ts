import type {
	ChurchPreceptQuestionsService,
	ChurchPreceptsService,
} from "../../../services/church-precepts";
import type { ExaminationLoader } from "../content";

export function createChurchPreceptsLoader({
	churchPreceptsService,
	churchPreceptQuestionsService,
}: {
	churchPreceptsService: ChurchPreceptsService;
	churchPreceptQuestionsService: ChurchPreceptQuestionsService;
}): ExaminationLoader {
	return async (path, signal) => {
		const items = await churchPreceptsService.list(path, signal);

		const sectionRequests = items.map(async (item) => {
			const key = `${path}/${item.id}`;

			const questionItems =
				await churchPreceptQuestionsService.listForChurchPrecept(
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
