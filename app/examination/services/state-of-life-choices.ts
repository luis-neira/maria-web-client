import type { StateOfLifeCategoriesApi } from "@api/state-of-life-categories";
import type { StatesOfLifeApi } from "@api/states-of-life";

export type { CatalogOption } from "@api/state-of-life-categories";
export type { StateOfLife } from "@api/states-of-life";

export function createStateOfLifeCatalogService({
	stateOfLifeCategoriesService,
	statesOfLifeService,
}: {
	stateOfLifeCategoriesService: StateOfLifeCategoriesApi;
	statesOfLifeService: StatesOfLifeApi;
}) {
	return {
		async loadStateOfLifeCatalog(signal: AbortSignal) {
			const [categories, statesOfLife] = await Promise.all([
				stateOfLifeCategoriesService.list(signal),
				statesOfLifeService.list(signal),
			]);
			return { categories, statesOfLife };
		},
	};
}
