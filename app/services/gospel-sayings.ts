import { fetchList, idField, record, stringField } from "./api-response";
import type { TextResource } from "./resource-lists";

export const gospelSayingsService = {
	async list(
		path: string,
		signal: AbortSignal,
	): Promise<(TextResource & { citation: string })[]> {
		return (await fetchList(path, signal)).map((value) => {
			const item = record(value);
			return {
				id: idField(item, "id"),
				text: stringField(item, "text"),
				citation: stringField(item, "citation"),
			};
		});
	},
};
