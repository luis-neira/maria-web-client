import type {
	SocialTeachingQuestionsApi,
	SocialTeachingThemesApi,
} from "@api/social-teaching";
import type { ExaminationContentApi } from "../examination-content";

export function createSocialTeachingThemesContentService({
	socialTeachingThemesApi,
	socialTeachingQuestionsApi,
}: {
	socialTeachingThemesApi: SocialTeachingThemesApi;
	socialTeachingQuestionsApi: SocialTeachingQuestionsApi;
}): ExaminationContentApi {
	return async (path, signal) => {
		const items = await socialTeachingThemesApi.list(path, signal);

		const sectionRequests = items.map(async (item) => {
			const key = `${path}/${item.id}`;

			const questionItems = await socialTeachingQuestionsApi.listForTheme(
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
