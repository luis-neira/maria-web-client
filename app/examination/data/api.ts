import { httpClient } from "../../http/client";
import { HttpStatusError } from "../../http/http-client";

export type CatalogOption = { key: string; title: string };
export type StateOfLife = CatalogOption & {
	stateOfLifeCategoryKey: string;
};

export async function fetchList<T>(
	path: string,
	signal: AbortSignal,
): Promise<T[]> {
	let payload: unknown;
	try {
		payload = await httpClient.getJson(path, signal);
	} catch (error) {
		if (error instanceof HttpStatusError) {
			throw new Error(`Maria API returned HTTP ${error.status} for ${path}`);
		}
		throw error;
	}
	const data = (payload as { data?: unknown } | null)?.data;
	if (!Array.isArray(data)) {
		throw new Error(`Maria API returned an invalid list for ${path}`);
	}
	return data as T[];
}

export async function loadStateOfLifeCatalog(signal: AbortSignal) {
	const [categories, statesOfLife] = await Promise.all([
		fetchList<CatalogOption>("/api/state-of-life-categories", signal),
		fetchList<StateOfLife>("/api/states-of-life", signal),
	]);
	return { categories, statesOfLife };
}
