import { textResources } from "./resource-lists";

export const commandmentsService = {
	list: (path: string, signal: AbortSignal) =>
		textResources(path, signal, "number"),
};
export const commandmentQuestionsService = {
	listForCommandment: (path: string, id: number, signal: AbortSignal) =>
		textResources(`${path}/${id}/questions`, signal),
};
