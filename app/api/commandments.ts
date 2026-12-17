import type { ApiClient } from '../http/client'
import type { TextResource } from './resource-lists'

export function createCommandmentsApi(apiClient: ApiClient) {
  return {
    async list(
      path: string,
      signal: AbortSignal
    ): Promise<{ number: number; text: string }[]> {
      const response = await apiClient.getJson<{
        data: { number: number; text: string }[]
      }>(path, signal)

      return response.data.map(({ number, text }) => ({ number, text }))
    }
  }
}

export function createCommandmentQuestionsApi(apiClient: ApiClient) {
  return {
    async listForCommandment(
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

export type CommandmentsApi = ReturnType<typeof createCommandmentsApi>

export type CommandmentQuestionsApi = ReturnType<
  typeof createCommandmentQuestionsApi
>
