import type {
	createDutiesService,
	createDutyQuestionsService,
} from "../../../services/duties";
import type { createStateOfLifeExaminationService } from "../../../services/state-of-life-examination";
import type { ExaminationLoader } from "../content";
import { content, sections } from "./shared";

export function createStateOfLifeExaminationLoader({
	stateOfLifeExaminationService,
	dutiesService,
	dutyQuestionsService,
}: {
	stateOfLifeExaminationService: ReturnType<
		typeof createStateOfLifeExaminationService
	>;
	dutiesService: ReturnType<typeof createDutiesService>;
	dutyQuestionsService: ReturnType<typeof createDutyQuestionsService>;
}): ExaminationLoader {
	return async (path, signal) => {
		await stateOfLifeExaminationService.get(path, signal);

		const duties = await dutiesService.listForExamination(path, signal);

		return content(
			await sections(
				duties.path,
				duties.items,
				dutyQuestionsService.listForDuty,
				signal,
			),
		);
	};
}
