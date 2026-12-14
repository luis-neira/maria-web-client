import axios from "axios";
import { type HttpClient, HttpStatusError } from "./http-client";

export function createAxiosClient(baseUrl: string): HttpClient {
	return {
		async getJson(path, signal) {
			let response: { status: number; data: unknown };
			try {
				response = await axios.get(`${baseUrl}${path}`, {
					signal,
					responseType: "text",
					validateStatus: () => true,
				});
			} catch {
				throw new Error(
					signal.aborted ? "HTTP request aborted" : "HTTP request failed",
				);
			}
			if (response.status < 200 || response.status >= 300) {
				throw new HttpStatusError(response.status);
			}
			try {
				return JSON.parse(response.data as string) as unknown;
			} catch {
				throw new Error("HTTP response contained invalid JSON");
			}
		},
	};
}
