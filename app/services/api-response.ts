import { createApiClient } from "../http/client";
import { HttpStatusError } from "../http/http-client";

export async function fetchList(
	path: string,
	signal: AbortSignal,
): Promise<unknown[]> {
	let payload: unknown;
	try {
		payload = await createApiClient(path).getJson<unknown>(signal);
	} catch (error) {
		if (error instanceof HttpStatusError) {
			throw new Error(`Maria API returned HTTP ${error.status} for ${path}`);
		}
		throw error;
	}
	const data = (payload as { data?: unknown } | null)?.data;
	if (!Array.isArray(data))
		throw new Error(`Maria API returned an invalid list for ${path}`);
	return data;
}

export function record(value: unknown): Record<string, unknown> {
	if (!value || typeof value !== "object" || Array.isArray(value))
		throw new Error("Invalid examination record");
	return value as Record<string, unknown>;
}

export function stringField(
	item: Record<string, unknown>,
	field: string,
): string {
	const value = item[field];
	if (typeof value !== "string" || !value.trim())
		throw new Error(`Invalid ${field} in examination content`);
	return value;
}

export function idField(item: Record<string, unknown>, field: string): number {
	const value = item[field];
	if (typeof value !== "number" || !Number.isSafeInteger(value) || value < 1)
		throw new Error(`Invalid ${field} in examination content`);
	return value;
}

export function apiPath(item: Record<string, unknown>, field: string): string {
	const path = stringField(item, field);
	const url = new URL(path, "https://maria.invalid");
	if (
		!path.startsWith("/api/") ||
		url.pathname !== path ||
		url.search ||
		url.hash
	)
		throw new Error("Invalid examination resource path");
	return path;
}
