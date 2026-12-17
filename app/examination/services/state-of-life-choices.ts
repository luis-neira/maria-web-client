import type { StateOfLifeCategoriesApi } from '@api/state-of-life-categories'
import type { StatesOfLifeApi } from '@api/states-of-life'

export type { CatalogOption } from '@api/state-of-life-categories'

export type { StateOfLife } from '@api/states-of-life'

export function createStateOfLifeCatalogService({
  stateOfLifeCategoriesApi,
  statesOfLifeApi
}: {
  stateOfLifeCategoriesApi: StateOfLifeCategoriesApi
  statesOfLifeApi: StatesOfLifeApi
}) {
  return {
    async loadCatalog(signal: AbortSignal) {
      const [categories, statesOfLife] = await Promise.all([
        stateOfLifeCategoriesApi.list(signal),
        statesOfLifeApi.list(signal)
      ])

      return { categories, statesOfLife }
    }
  }
}
