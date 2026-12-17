import { createApiClient } from './client'

describe('API client', () => {
  it('uses the injected HTTP client for a request', async () => {
    const getJson = vi.fn().mockResolvedValue({ data: ['result'] })
    const client = createApiClient({ getJson })
    const signal = new AbortController().signal

    await expect(client.getJson('/api/example', signal)).resolves.toEqual({
      data: ['result']
    })
    expect(getJson).toHaveBeenCalledWith('/api/example', signal)
  })
})
