import { expectTypeOf } from 'vitest'
import type {
  CatalogOption,
  StateOfLifeCategoriesApi
} from './state-of-life-categories'

describe('state of life categories service types', () => {
  it('returns an array of catalog options', () => {
    expectTypeOf<StateOfLifeCategoriesApi['list']>().returns.toEqualTypeOf<
      Promise<CatalogOption[]>
    >()
  })
})
