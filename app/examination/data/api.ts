import type { StateOfLifeCategoriesService } from "../../services/state-of-life-categories";
import type { StatesOfLifeService } from "../../services/states-of-life";

export type { CatalogOption } from "../../services/state-of-life-categories";
export type { StateOfLife } from "../../services/states-of-life";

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
