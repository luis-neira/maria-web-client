import type {
  CommandmentQuestionsApi,
  CommandmentsApi
} from '@api/commandments'
import type { ExaminationContentService } from '../../examination-content'

export function createCommandmentsContentService({
  commandmentsApi,
  commandmentQuestionsApi
}: {
  commandmentsApi: CommandmentsApi
  commandmentQuestionsApi: CommandmentQuestionsApi
}): ExaminationContentService {
  return async (path, signal) => {
    const items = await commandmentsApi.list(path, signal)

    const sectionRequests = items.map(async item => {
      const key = `${path}/${item.number}`

      const questionItems = await commandmentQuestionsApi.listForCommandment(
        path,
        item.number,
        signal
      )

      return {
        key,
        title: item.text,
        commandmentNumber: item.number,
        questions: questionItems.map(question => ({
          key: `${key}/questions/${question.id}`,
          text: question.text
        }))
      }
    })

    return Promise.all(sectionRequests)
  }
}
