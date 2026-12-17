import { createClientDependencies } from './client-dependencies'
import type { HttpClient } from './http/http-client'

describe('client dependencies', () => {
  it('keeps examination sessions independent between applications', () => {
    const http: HttpClient = {
      getJson: async () => {
        throw new Error('Unexpected request')
      }
    }
    const first = createClientDependencies(http)
    const second = createClientDependencies(http)

    first.examinationSession.confirmSelection('married')

    expect(
      first.examinationSession.getSnapshot()?.confirmedStateOfLifeKey
    ).toBe('married')
    expect(second.examinationSession.getSnapshot()).toBeUndefined()
  })
})
