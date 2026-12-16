import type {
	SocialTeachingQuestionsService,
	SocialTeachingThemesService,
} from "../../api/social-teaching";
import type { ExaminationContentService } from "./examination-content";

export function createSocialTeachingThemesContentService({
	socialTeachingThemesService,
	socialTeachingQuestionsService,
}: {
	socialTeachingThemesService: SocialTeachingThemesService;
	socialTeachingQuestionsService: SocialTeachingQuestionsService;
}): ExaminationContentService {
	return async (path, signal) => {
		const items = await socialTeachingThemesService.list(path, signal);

		const sectionRequests = items.map(async (item) => {
			const key = `${path}/${item.id}`;

			const questionItems = await socialTeachingQuestionsService.listForTheme(
				path,
				item.id,
				signal,
			);
			return {
				key,
				title: item.title,
				questions: questionItems.map((question) => ({
					key: `${key}/questions/${question.id}`,
					text: question.text,
				})),
			};
		});

		return Promise.all(sectionRequests);
	};
}
