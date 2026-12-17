import type { ApiClient } from '../http/client'
import type { TextResource, TitledResource } from './resource-lists'

export function createSocialTeachingThemesApi(apiClient: ApiClient) {
  return {
    async list(path: string, signal: AbortSignal): Promise<TitledResource[]> {
      const response = await apiClient.getJson<{
        data: TitledResource[]
      }>(path, signal)

      return response.data.map(({ id, title }) => ({ id, title }))
    }
  }
}

export function createSocialTeachingQuestionsApi(apiClient: ApiClient) {
  return {
    async listForTheme(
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

export type SocialTeachingThemesApi = ReturnType<
  typeof createSocialTeachingThemesApi
>

export type SocialTeachingQuestionsApi = ReturnType<
  typeof createSocialTeachingQuestionsApi
>
