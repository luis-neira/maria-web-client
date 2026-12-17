import { createClientDependencies } from './client-dependencies'
import type { CatalogEntry } from './examination/services/examination-catalog'
import type { HttpClient } from './http/http-client'

const requests =
  vi.fn<(path: string, signal: AbortSignal) => Promise<unknown>>()
const clientDependencies = createClientDependencies({
  getJson: requests
} as HttpClient)
const { examinationContentServices, examinationCatalogService } =
  clientDependencies
const loadExaminationCatalog = examinationCatalogService.loadCatalog

function loadExamination(entry: CatalogEntry, signal: AbortSignal) {
  return examinationContentServices[entry.resourceType](entry.path, signal)
}

describe('examination content', () => {
  it('loads a state of life examination and its duties using the same signal', async () => {
    const signal = new AbortController().signal
    requests.mockImplementation(async path => {
      if (path === '/api/states-of-life/lay/examination-catalog') {
        return {
          data: [
            {
              resourceType: 'state-of-life-examination',
              path: '/api/examination',
              title: 'Examination'
            }
          ]
        }
      }

      if (path === '/api/examination') {
        return { data: { id: 1 } }
      }

      if (path === '/api/examination/duties') {
        return { data: [] }
      }

      throw new Error(`Unexpected request ${path}`)
    })

    const [entry] = await loadExaminationCatalog('lay', signal)
    await expect(loadExamination(entry, signal)).resolves.toEqual([])
    expect(requests).toHaveBeenCalledWith('/api/examination', signal)
    expect(requests).toHaveBeenCalledWith('/api/examination/duties', signal)
  })

  it('uses the catalog order and the starting path supplied for each resource', async () => {
    requests.mockImplementation(async path => {
      switch (path) {
        case '/api/states-of-life/lay%2Fvisitor/examination-catalog':
          return {
            data: [
              {
                resourceType: 'social-teaching-themes',
                title: 'Social teaching',
                path: '/api/themes'
              },
              {
                resourceType: 'church-precepts',
                title: 'Precepts',
                path: '/api/church-precepts'
              }
            ]
          }
        case '/api/themes':
          return { data: [{ id: 5, title: 'Dignity' }] }
        case '/api/themes/5/questions':
          return {
            data: [
              { id: 2, text: 'Social question two' },
              { id: 1, text: 'Social question one' }
            ]
          }
        case '/api/church-precepts':
          return { data: [{ id: 5, text: 'First precept' }] }
        case '/api/church-precepts/5/questions':
          return { data: [{ id: 2, text: 'Precept question' }] }
        default:
          throw new Error(`Unexpected request ${path}`)
      }
    })

    const signal = new AbortController().signal
    const entries = await loadExaminationCatalog('lay/visitor', signal)
    expect(entries.map(({ title }) => title)).toEqual([
      'Social teaching',
      'Precepts'
    ])
    const social = await loadExamination(entries[0], signal)
    const precepts = await loadExamination(entries[1], signal)

    expect(social).toEqual([
      {
        key: '/api/themes/5',
        title: 'Dignity',
        questions: [
          { key: '/api/themes/5/questions/2', text: 'Social question two' },
          { key: '/api/themes/5/questions/1', text: 'Social question one' }
        ]
      }
    ])
    expect(precepts).toEqual([
      {
        key: '/api/church-precepts/5',
        title: 'First precept',
        questions: [
          {
            key: '/api/church-precepts/5/questions/2',
            text: 'Precept question'
          }
        ]
      }
    ])
  })

  it('replaces paths when a catalog is refreshed', async () => {
    requests.mockResolvedValueOnce({
      data: [
        { resourceType: 'commandments', title: 'Commandments', path: '/old' }
      ]
    })
    requests.mockResolvedValueOnce({
      data: [
        { resourceType: 'commandments', title: 'Commandments', path: '/new' }
      ]
    })
    requests.mockResolvedValueOnce({ data: [] })
    const signal = new AbortController().signal

    await loadExaminationCatalog('refreshed', signal)
    const [entry] = await loadExaminationCatalog('refreshed', signal)
    await expect(loadExamination(entry, signal)).resolves.toEqual([])
    expect(requests).toHaveBeenCalledWith('/new', signal)
  })

  it('passes through question data returned by the API', async () => {
    requests
      .mockResolvedValueOnce({
        data: [
          {
            resourceType: 'commandments',
            path: '/api/commandments',
            title: 'Ten Commandments'
          }
        ]
      })
      .mockResolvedValueOnce({
        data: [{ number: 1, text: 'First commandment' }]
      })
      .mockResolvedValueOnce({ data: [{ id: 2, text: null }] })

    const signal = new AbortController().signal
    const [entry] = await loadExaminationCatalog('lay', signal)
    await expect(loadExamination(entry, signal)).resolves.toEqual([
      {
        key: '/api/commandments/1',
        commandmentNumber: 1,
        title: 'First commandment',
        questions: [{ key: '/api/commandments/1/questions/2', text: null }]
      }
    ])
  })
})
