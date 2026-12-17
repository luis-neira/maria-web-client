import type { ApiClient } from '../http/client'

type Form = { links: { rel: string; href: string }[] }

export function createOrderOfPenanceApi(apiClient: ApiClient) {
  return {
    async get(
      path: string,
      signal: AbortSignal
    ): Promise<{ prepQuestionsPath: string; gospelSayingsPath: string }> {
      const form = await apiClient.getJson<Form>(path, signal)

      return {
        prepQuestionsPath: (
          form.links.find(link => link.rel === 'prep-questions') as {
            href: string
          }
        ).href,
        gospelSayingsPath: (
          form.links.find(link => link.rel === 'gospel-sayings') as {
            href: string
          }
        ).href
      }
    }
  }
}

export type OrderOfPenanceApi = ReturnType<typeof createOrderOfPenanceApi>
