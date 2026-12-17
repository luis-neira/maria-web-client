import type { HttpClient } from './http-client'

export type ApiClient = Pick<HttpClient, 'getJson'>

export function createApiClient(httpClient: HttpClient): ApiClient {
  return {
    getJson: (path, signal) => httpClient.getJson(path, signal)
  }
}
