import { createApiClient } from "../http/client";
import { idField, record } from "./api-response";

export const stateOfLifeExaminationService = {
	async get(path: string, signal: AbortSignal): Promise<{ id: number }> {
		const response = record(
			await createApiClient(path).getJson<unknown>(signal),
		);
		return { id: idField(record(response.data), "id") };
	},
};
