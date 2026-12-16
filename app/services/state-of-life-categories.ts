import { fetchList, record, stringField } from "./api-response";

export type CatalogOption = { key: string; title: string };

export const stateOfLifeCategoriesService = {
	async list(signal: AbortSignal): Promise<CatalogOption[]> {
		return (await fetchList("/api/state-of-life-categories", signal)).map(
			(value) => {
				const item = record(value);
				return {
					key: stringField(item, "key"),
					title: stringField(item, "title"),
				};
			},
		);
	},
};
