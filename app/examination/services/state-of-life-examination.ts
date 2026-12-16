import type { DutiesService, DutyQuestionsService } from "../../api/duties";
import type { StateOfLifeExaminationService } from "../../api/state-of-life-examination";
import type { ExaminationContentService } from "./examination-content";

export function createStateOfLifeExaminationContentService({
	stateOfLifeExaminationService,
	dutiesService,
	dutyQuestionsService,
}: {
	stateOfLifeExaminationService: StateOfLifeExaminationService;
	dutiesService: DutiesService;
	dutyQuestionsService: DutyQuestionsService;
}): ExaminationContentService {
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
