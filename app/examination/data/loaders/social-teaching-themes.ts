import type {
	SocialTeachingQuestionsService,
	SocialTeachingThemesService,
} from "../../../services/social-teaching";
import type { ExaminationLoader } from "../content";

export function createSocialTeachingThemesLoader({
	socialTeachingThemesService,
	socialTeachingQuestionsService,
}: {
	socialTeachingThemesService: SocialTeachingThemesService;
	socialTeachingQuestionsService: SocialTeachingQuestionsService;
}): ExaminationLoader {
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
