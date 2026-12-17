// @vitest-environment node
import { createServer, type Server } from 'node:http'
import { createAxiosClient } from './axios-client'
import { HttpStatusError } from './http-client'

let server: Server
let baseUrl: string

beforeAll(async () => {
  server = createServer((request, response) => {
    if (request.url === '/missing') {
      response.writeHead(404).end('not found')
    } else if (request.url === '/invalid') {
      response.writeHead(200).end('not json')
    } else if (request.url === '/disconnect') {
      request.socket.destroy()
    } else if (request.url === '/pending') {
      return
    } else {
      response.writeHead(200, { 'Content-Type': 'application/json' })
      response.end('{"data":["choice"]}')
    }
  })
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
  const address = server.address()

  if (!address || typeof address === 'string') {
    throw new Error('No address')
  }

  baseUrl = `http://127.0.0.1:${address.port}`
})

afterAll(() => server.close())

describe('HTTP client', () => {
  it('returns parsed JSON', async () => {
    const client = createAxiosClient(baseUrl)
    await expect(
      client.getJson('/catalog', new AbortController().signal)
    ).resolves.toEqual({ data: ['choice'] })
  })

  it('exposes an application-owned status error', async () => {
    const client = createAxiosClient(baseUrl)
    await expect(
      client.getJson('/missing', new AbortController().signal)
    ).rejects.toMatchObject({ name: 'HttpStatusError', status: 404 })
    await expect(
      client.getJson('/missing', new AbortController().signal)
    ).rejects.toBeInstanceOf(HttpStatusError)
  })

  it.each(['/invalid', '/disconnect'])(
    'reports %s failures without Axios errors',
    async path => {
      const client = createAxiosClient(baseUrl)
      const error = await client
        .getJson(path, new AbortController().signal)
        .catch((failure: unknown) => failure)
      expect(error).toBeInstanceOf(Error)
      expect(error).not.toHaveProperty('isAxiosError')
    }
  )

  it('cancels an in-flight request when its signal aborts', async () => {
    const client = createAxiosClient(baseUrl)
    const controller = new AbortController()
    const request = client.getJson('/pending', controller.signal)
    controller.abort()
    await expect(request).rejects.toThrow('HTTP request aborted')
    expect(controller.signal.aborted).toBe(true)
  })
})
