import { describe, expect, it } from 'vitest'
import { createExaminationSession } from './redux-session'

describe('examination session', () => {
  it('keeps marked question wording until the mark is removed', () => {
    const session = createExaminationSession()
    session.confirmSelection('married')
    const reflection = {
      key: 'question-1',
      question: { key: 'question-1', text: 'Original wording' },
      examination: { key: 'exam-1', title: 'Examination' },
      section: { key: 'section-1', title: 'Section' }
    }
    session.toggleMark(reflection)
    expect(session.getSnapshot()?.marks).toEqual([reflection])
    session.toggleMark(reflection)
    expect(session.getSnapshot()?.marks).toEqual([])
  })
})
