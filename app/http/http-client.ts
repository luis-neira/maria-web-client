export interface HttpClient {
  getJson<T>(path: string, signal: AbortSignal): Promise<T>
}

export class HttpStatusError extends Error {
  constructor(public readonly status: number) {
    super(`HTTP ${status}`)
    this.name = 'HttpStatusError'
  }
}
