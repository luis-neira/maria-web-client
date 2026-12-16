import type {
	ChurchPreceptQuestionsService,
	ChurchPreceptsService,
} from "../../api/church-precepts";
import type { ExaminationContentService } from "./examination-content";

export function createChurchPreceptsContentService({
	churchPreceptsService,
	churchPreceptQuestionsService,
}: {
	churchPreceptsService: ChurchPreceptsService;
	churchPreceptQuestionsService: ChurchPreceptQuestionsService;
}): ExaminationContentService {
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
