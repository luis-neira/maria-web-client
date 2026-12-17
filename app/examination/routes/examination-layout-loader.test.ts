import { createClientDependencies } from '../../client-dependencies'
import { createExaminationLayoutLoader } from './examination-layout-loader'

describe('examination session loader', () => {
  it('returns the catalog supplied by its service', async () => {
    const catalog = {
      categories: [{ key: 'lay', title: 'Lay' }],
      statesOfLife: []
    }
    const load = createExaminationLayoutLoader({
      ...createClientDependencies({
        getJson: async () => {
          throw new Error('Unexpected request')
        }
      }),
      stateOfLifeCatalogService: { loadCatalog: async () => catalog }
    })

    await expect(
      load({ request: new Request('http://localhost/examination') })
    ).resolves.toEqual({ catalog })
  })
})
