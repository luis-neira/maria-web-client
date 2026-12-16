import type {
	createChurchPreceptQuestionsService,
	createChurchPreceptsService,
} from "../../../services/church-precepts";
import type { ExaminationLoader } from "../content";
import { content, sections } from "./shared";

export function createChurchPreceptsLoader({
	churchPreceptsService,
	churchPreceptQuestionsService,
}: {
	churchPreceptsService: ReturnType<typeof createChurchPreceptsService>;
	churchPreceptQuestionsService: ReturnType<
		typeof createChurchPreceptQuestionsService
	>;
}): ExaminationLoader {
	return async (path, signal) => {
		const items = await churchPreceptsService.list(path, signal);

		return content(
			await sections(
				path,
				items.map((item) => ({ id: item.id, title: item.text })),
				churchPreceptQuestionsService.listForChurchPrecept,
				signal,
			),
		);
	};
}
