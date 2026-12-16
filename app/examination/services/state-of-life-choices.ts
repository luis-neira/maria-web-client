import type { StateOfLifeCategoriesService } from "../../api/state-of-life-categories";
import type { StatesOfLifeService } from "../../api/states-of-life";

export type { CatalogOption } from "../../api/state-of-life-categories";
export type { StateOfLife } from "../../api/states-of-life";

export function createStateOfLifeCatalog({
	stateOfLifeCategoriesService,
	statesOfLifeService,
}: {
	stateOfLifeCategoriesService: StateOfLifeCategoriesService;
	statesOfLifeService: StatesOfLifeService;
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
