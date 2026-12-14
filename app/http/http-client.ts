export interface HttpClient {
	getJson(path: string, signal: AbortSignal): Promise<unknown>;
}

export class HttpStatusError extends Error {
	constructor(public readonly status: number) {
		super(`HTTP ${status}`);
		this.name = "HttpStatusError";
	}
}
