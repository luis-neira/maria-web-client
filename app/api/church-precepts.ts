import type { ApiClient } from '../http/client'
import type { TextResource } from './resource-lists'

export function createChurchPreceptsApi(apiClient: ApiClient) {
  return {
    async list(path: string, signal: AbortSignal): Promise<TextResource[]> {
      const response = await apiClient.getJson<{
        data: TextResource[]
      }>(path, signal)

      return response.data.map(({ id, text }) => ({ id, text }))
    }
  }
}

export function createChurchPreceptQuestionsApi(apiClient: ApiClient) {
  return {
    async listForChurchPrecept(
      path: string,
      id: number,
      signal: AbortSignal
    ): Promise<TextResource[]> {
      const response = await apiClient.getJson<{
        data: TextResource[]
      }>(`${path}/${id}/questions`, signal)

      return response.data.map(({ id, text }) => ({ id, text }))
    }
  }
}

export type ChurchPreceptsApi = ReturnType<typeof createChurchPreceptsApi>

export type ChurchPreceptQuestionsApi = ReturnType<
  typeof createChurchPreceptQuestionsApi
>
