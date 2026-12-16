import { textResources } from "./resource-lists";

export const churchPreceptsService = {
	list: (path: string, signal: AbortSignal) => textResources(path, signal),
};
export const churchPreceptQuestionsService = {
	listForChurchPrecept: (path: string, id: number, signal: AbortSignal) =>
		textResources(`${path}/${id}/questions`, signal),
};
