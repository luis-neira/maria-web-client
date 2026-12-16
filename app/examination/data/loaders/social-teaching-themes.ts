import type {
	createSocialTeachingQuestionsService,
	createSocialTeachingThemesService,
} from "../../../services/social-teaching";
import type { ExaminationLoader } from "../content";
import { content, sections } from "./shared";

export function createSocialTeachingThemesLoader({
	socialTeachingThemesService,
	socialTeachingQuestionsService,
}: {
	socialTeachingThemesService: ReturnType<
		typeof createSocialTeachingThemesService
	>;
	socialTeachingQuestionsService: ReturnType<
		typeof createSocialTeachingQuestionsService
	>;
}): ExaminationLoader {
	return async (path, signal) => {
		const items = await socialTeachingThemesService.list(path, signal);

		return content(
			await sections(
				path,
				items,
				socialTeachingQuestionsService.listForTheme,
				signal,
			),
		);
	};
}
