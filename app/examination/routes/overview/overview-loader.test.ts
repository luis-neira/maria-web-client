import { createClientDependencies } from '../../../client-dependencies'
import { createOverviewLoader } from './overview-loader'

describe('examination overview loader', () => {
  it('loads the selected examination through its supplied dependencies', async () => {
    const entry = {
      key: 'commandments:/api/commandments',
      resourceType: 'commandments' as const,
      path: '/api/commandments',
      title: 'Commandments'
    }
    const content = [{ key: 'first', title: 'First', questions: [] }]
    const loadContent = async () => content
    const clientDependencies = createClientDependencies({
      getJson: async () => {
        throw new Error('Unexpected request')
      }
    })
    clientDependencies.examinationSession.confirmSelection('married')
    const load = createOverviewLoader({
      ...clientDependencies,
      examinationCatalogService: { loadCatalog: async () => [entry] },
      examinationContentServices: {
        commandments: loadContent,
        'church-precepts': loadContent,
        'social-teaching-themes': loadContent,
        'order-of-penance': loadContent,
        'state-of-life-examination': loadContent
      }
    })

    await expect(
      load({
        request: new Request('http://localhost/examination/commandments'),
        params: { examination: 'commandments' }
      })
    ).resolves.toEqual({
      catalog: { status: 'ready', data: [entry] },
      entry,
      content: { status: 'ready', data: content }
    })
  })
})
