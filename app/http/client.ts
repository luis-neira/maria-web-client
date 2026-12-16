import { mariaApiBaseUrl } from "../maria-api";
import { createAxiosClient } from "./axios-client";

const httpClient = createAxiosClient(mariaApiBaseUrl);

export function createApiClient(path: string) {
	return {
		async getJson<T>(signal: AbortSignal): Promise<T> {
			return (await httpClient.getJson<T>(path, signal)) as T;
		},
	};
}
