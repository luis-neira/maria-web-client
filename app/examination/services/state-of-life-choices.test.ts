// @vitest-environment node
import { createServer, type Server } from 'node:http'
import { createClientDependencies } from '../../client-dependencies'
import { createAxiosClient } from '../../http/axios-client'

let server: Server
let loadStateOfLifeCatalog: ReturnType<
  typeof createClientDependencies
>['stateOfLifeCatalogService']['loadCatalog']
let categoriesStatus = 200

beforeAll(async () => {
  server = createServer((request, response) => {
    response.setHeader('Content-Type', 'application/json')

    if (request.url === '/api/state-of-life-categories') {
      response.writeHead(categoriesStatus)
      response.end(JSON.stringify({ data: [{ key: 'lay', title: 'Lay' }] }))
    } else if (request.url === '/api/states-of-life') {
      response.end(
        JSON.stringify({
          data: [
            { key: 'married', title: 'Married', stateOfLifeCategoryKey: 'lay' }
          ]
        })
      )
    } else {
      response.writeHead(404).end()
    }
  })
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()

  if (!address || typeof address === 'string') {
    throw new Error('No address')
  }

  loadStateOfLifeCatalog = createClientDependencies(
    createAxiosClient(`http://127.0.0.1:${address.port}`)
  ).stateOfLifeCatalogService.loadCatalog
})

afterAll(() => {
  server.close()
  vi.unstubAllEnvs()
})

afterEach(() => {
  categoriesStatus = 200
})

describe('state of life catalog', () => {
  it('loads both catalog lists through the HTTP client', async () => {
    await expect(
      loadStateOfLifeCatalog(new AbortController().signal)
    ).resolves.toEqual({
      categories: [{ key: 'lay', title: 'Lay' }],
      statesOfLife: [
        { key: 'married', title: 'Married', stateOfLifeCategoryKey: 'lay' }
      ]
    })
  })

  it('reports the HTTP status when the catalog request fails', async () => {
    categoriesStatus = 503
    await expect(
      loadStateOfLifeCatalog(new AbortController().signal)
    ).rejects.toThrow('HTTP 503')
  })
})
