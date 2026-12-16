import { textResources, titledResources } from "./resource-lists";

export const socialTeachingThemesService = { list: titledResources };
export const socialTeachingQuestionsService = {
	listForTheme: (path: string, id: number, signal: AbortSignal) =>
		textResources(`${path}/${id}/questions`, signal),
};
