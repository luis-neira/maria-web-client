import { textResources } from "./resource-lists";

export const gospelSayingQuestionsService = {
	listForGospelSaying: (path: string, id: number, signal: AbortSignal) =>
		textResources(`${path}/${id}/questions`, signal),
};
