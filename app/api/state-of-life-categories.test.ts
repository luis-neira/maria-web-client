import axios from 'axios'
import { createAxiosClient } from '../http/axios-client'
import { createStateOfLifeCategoriesApi } from './state-of-life-categories'

const stateOfLifeCategoriesService = createStateOfLifeCategoriesApi(
  createAxiosClient('http://localhost:3000')
)

vi.mock('axios', () => ({ default: { get: vi.fn() } }))

describe('state of life categories service', () => {
  it('returns categories from the categories endpoint', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      status: 200,
      data: JSON.stringify({ data: [{ key: 'lay', title: 'Lay' }] })
    })

    const signal = new AbortController().signal

    await expect(stateOfLifeCategoriesService.list(signal)).resolves.toEqual([
      { key: 'lay', title: 'Lay' }
    ])
    expect(axios.get).toHaveBeenCalledWith(
      expect.stringMatching(/\/api\/state-of-life-categories$/),
      expect.objectContaining({ signal })
    )
  })

  it('trusts category data returned by the API', async () => {
    vi.mocked(axios.get).mockResolvedValue({
      status: 200,
      data: JSON.stringify({ data: [{ key: 'lay', title: null }] })
    })

    await expect(
      stateOfLifeCategoriesService.list(new AbortController().signal)
    ).resolves.toEqual([{ key: 'lay', title: null }])
  })
})
