import { createCommandmentsApi } from './commandments'

describe('commandments service', () => {
  it('maps commandments returned by its injected API client', async () => {
    const getJson = vi.fn().mockResolvedValue({
      data: [{ number: 1, text: 'First commandment' }]
    })
    const service = createCommandmentsApi({ getJson })
    const signal = new AbortController().signal

    await expect(
      service.list('/catalog/commandments', signal)
    ).resolves.toEqual([{ number: 1, text: 'First commandment' }])
    expect(getJson).toHaveBeenCalledWith('/catalog/commandments', signal)
  })
})
