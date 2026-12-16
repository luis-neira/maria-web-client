import type {
	createCommandmentQuestionsService,
	createCommandmentsService,
} from "../../../services/commandments";
import type { ExaminationLoader } from "../content";
import { content, sections } from "./shared";

export function createCommandmentsLoader({
	commandmentsService,
	commandmentQuestionsService,
}: {
	commandmentsService: ReturnType<typeof createCommandmentsService>;
	commandmentQuestionsService: ReturnType<
		typeof createCommandmentQuestionsService
	>;
}): ExaminationLoader {
	return async (path, signal) => {
		const items = await commandmentsService.list(path, signal);

		return content(
			await sections(
				path,
				items.map((item) => ({ id: item.id, title: item.text })),
				commandmentQuestionsService.listForCommandment,
				signal,
			),
		);
	};
}
