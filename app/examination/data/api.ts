import { stateOfLifeCategoriesService } from "../../services/state-of-life-categories";
import { statesOfLifeService } from "../../services/states-of-life";

export type { CatalogOption } from "../../services/state-of-life-categories";
export type { StateOfLife } from "../../services/states-of-life";

export async function loadStateOfLifeCatalog(signal: AbortSignal) {
	const [categories, statesOfLife] = await Promise.all([
		stateOfLifeCategoriesService.list(signal),
		statesOfLifeService.list(signal),
	]);
	return { categories, statesOfLife };
}
