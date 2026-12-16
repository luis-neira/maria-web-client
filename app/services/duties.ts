import { textResources, titledResources } from "./resource-lists";

export const dutiesService = {
	async listForExamination(examinationPath: string, signal: AbortSignal) {
		const path = `${examinationPath}/duties`;
		return { path, items: await titledResources(path, signal) };
	},
};
export const dutyQuestionsService = {
	listForDuty: (path: string, id: number, signal: AbortSignal) =>
		textResources(`${path}/${id}/questions`, signal),
};
