import { mariaApiBaseUrl } from "../maria-api";

export type CatalogOption = { key: string; title: string };
export type StateOfLife = CatalogOption & {
	stateOfLifeCategoryKey: string;
};

function isCatalogOption(value: unknown): value is CatalogOption {
	return (
		typeof value === "object" &&
		value !== null &&
		"key" in value &&
		typeof value.key === "string" &&
		"title" in value &&
		typeof value.title === "string"
	);
}

function isStateOfLife(value: unknown): value is StateOfLife {
	return (
		isCatalogOption(value) &&
		"stateOfLifeCategoryKey" in value &&
		typeof value.stateOfLifeCategoryKey === "string"
	);
}

async function fetchList<T>(
	path: string,
	isItem: (value: unknown) => value is T,
	signal: AbortSignal,
): Promise<T[]> {
	const response = await fetch(`${mariaApiBaseUrl}/api/${path}`, { signal });
	if (!response.ok) {
		throw new Error(`Maria API returned HTTP ${response.status} for ${path}`);
	}

	const payload: unknown = await response.json();
	if (
		typeof payload !== "object" ||
		payload === null ||
		!("data" in payload) ||
		!Array.isArray(payload.data) ||
		!payload.data.every(isItem)
	) {
		throw new Error(`Maria API returned an invalid list for ${path}`);
	}
	return payload.data;
}

export async function loadStateOfLifeCatalog(signal: AbortSignal) {
	const [categories, statesOfLife] = await Promise.all([
		fetchList("state-of-life-categories", isCatalogOption, signal),
		fetchList("states-of-life", isStateOfLife, signal),
	]);
	return { categories, statesOfLife };
}
