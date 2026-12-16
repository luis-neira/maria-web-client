import type {
	DutiesService,
	DutyQuestionsService,
} from "../../../services/duties";
import type { StateOfLifeExaminationService } from "../../../services/state-of-life-examination";
import type { ExaminationLoader } from "../content";

export function createStateOfLifeExaminationLoader({
	stateOfLifeExaminationService,
	dutiesService,
	dutyQuestionsService,
}: {
	stateOfLifeExaminationService: StateOfLifeExaminationService;
	dutiesService: DutiesService;
	dutyQuestionsService: DutyQuestionsService;
}): ExaminationLoader {
	return async (path, signal) => {
		await stateOfLifeExaminationService.get(path, signal);

		const duties = await dutiesService.listForExamination(path, signal);

		const sectionRequests = duties.items.map(async (duty) => {
			const key = `${duties.path}/${duty.id}`;

			const questionItems = await dutyQuestionsService.listForDuty(
				duties.path,
				duty.id,
				signal,
			);
			return {
				key,
				title: duty.title,
				questions: questionItems.map((question) => ({
					key: `${key}/questions/${question.id}`,
					text: question.text,
				})),
			};
		});

		return Promise.all(sectionRequests);
	};
}
