import type { ApiClient } from '../http/client'

export type ResourceType =
  | 'commandments'
  | 'church-precepts'
  | 'order-of-penance'
  | 'social-teaching-themes'
  | 'state-of-life-examination'

export type ExaminationCatalogResource = {
  resourceType: ResourceType
  path: string
  title: string
}

export function createExaminationCatalogApi(apiClient: ApiClient) {
  return {
    async listForStateOfLife(
      key: string,
      signal: AbortSignal
    ): Promise<ExaminationCatalogResource[]> {
      const response = await apiClient.getJson<{
        data: ExaminationCatalogResource[]
      }>(
        `/api/states-of-life/${encodeURIComponent(key)}/examination-catalog`,
        signal
      )

      return response.data.map(({ resourceType, path, title }) => ({
        resourceType,
        path,
        title
      }))
    }
  }
}

export type ExaminationCatalogApi = ReturnType<
  typeof createExaminationCatalogApi
>
