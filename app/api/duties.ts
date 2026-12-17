import type { ApiClient } from '../http/client'
import type { TextResource, TitledResource } from './resource-lists'

export function createDutiesApi(apiClient: ApiClient) {
  return {
    async listForExamination(
      examinationPath: string,
      signal: AbortSignal
    ): Promise<{ path: string; items: TitledResource[] }> {
      const path = `${examinationPath}/duties`

      const response = await apiClient.getJson<{
        data: TitledResource[]
      }>(path, signal)

      return {
        path,
        items: response.data.map(({ id, title }) => ({ id, title }))
      }
    }
  }
}

export function createDutyQuestionsApi(apiClient: ApiClient) {
  return {
    async listForDuty(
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

export type DutiesApi = ReturnType<typeof createDutiesApi>

export type DutyQuestionsApi = ReturnType<typeof createDutyQuestionsApi>
