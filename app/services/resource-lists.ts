import { fetchList, idField, record, stringField } from "./api-response";

export type TextResource = { id: number; text: string };
export type TitledResource = { id: number; title: string };

export async function textResources(
	path: string,
	signal: AbortSignal,
	id = "id",
): Promise<TextResource[]> {
	return (await fetchList(path, signal)).map((value) => {
		const item = record(value);
		return { id: idField(item, id), text: stringField(item, "text") };
	});
}
export async function titledResources(
	path: string,
	signal: AbortSignal,
): Promise<TitledResource[]> {
	return (await fetchList(path, signal)).map((value) => {
		const item = record(value);
		return { id: idField(item, "id"), title: stringField(item, "title") };
	});
}
