import type { DutiesApi, DutyQuestionsApi } from '@api/duties'
import type { StateOfLifeExaminationApi } from '@api/state-of-life-examination'
import type { ExaminationContentService } from '../../examination-content'

export function createStateOfLifeExaminationContentService({
  stateOfLifeExaminationApi,
  dutiesApi,
  dutyQuestionsApi
}: {
  stateOfLifeExaminationApi: StateOfLifeExaminationApi
  dutiesApi: DutiesApi
  dutyQuestionsApi: DutyQuestionsApi
}): ExaminationContentService {
  return async (path, signal) => {
    await stateOfLifeExaminationApi.get(path, signal)

    const duties = await dutiesApi.listForExamination(path, signal)

    const sectionRequests = duties.items.map(async duty => {
      const key = `${duties.path}/${duty.id}`

      const questionItems = await dutyQuestionsApi.listForDuty(
        duties.path,
        duty.id,
        signal
      )

      return {
        key,
        title: duty.title,
        questions: questionItems.map(question => ({
          key: `${key}/questions/${question.id}`,
          text: question.text
        }))
      }
    })

    return Promise.all(sectionRequests)
  }
}
