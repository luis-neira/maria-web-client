import type { ApiClient } from '../http/client'
import type { TextResource } from './resource-lists'

export function createGospelSayingQuestionsApi(apiClient: ApiClient) {
  return {
    async listForGospelSaying(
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

export type GospelSayingQuestionsApi = ReturnType<
  typeof createGospelSayingQuestionsApi
>
