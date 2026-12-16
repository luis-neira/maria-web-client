import { fetchList, record, stringField } from "./api-response";
import type { CatalogOption } from "./state-of-life-categories";

export type StateOfLife = CatalogOption & { stateOfLifeCategoryKey: string };
export const statesOfLifeService = {
	async list(signal: AbortSignal): Promise<StateOfLife[]> {
		return (await fetchList("/api/states-of-life", signal)).map((value) => {
			const item = record(value);
			return {
				key: stringField(item, "key"),
				title: stringField(item, "title"),
				stateOfLifeCategoryKey: stringField(item, "stateOfLifeCategoryKey"),
			};
		});
	},
};
