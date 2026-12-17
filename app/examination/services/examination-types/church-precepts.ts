import type {
  ChurchPreceptQuestionsApi,
  ChurchPreceptsApi
} from '@api/church-precepts'
import type { ExaminationContentService } from '../../examination-content'

export function createChurchPreceptsContentService({
  churchPreceptsApi,
  churchPreceptQuestionsApi
}: {
  churchPreceptsApi: ChurchPreceptsApi
  churchPreceptQuestionsApi: ChurchPreceptQuestionsApi
}): ExaminationContentService {
  return async (path, signal) => {
    const items = await churchPreceptsApi.list(path, signal)

    const sectionRequests = items.map(async item => {
      const key = `${path}/${item.id}`

      const questionItems =
        await churchPreceptQuestionsApi.listForChurchPrecept(
          path,
          item.id,
          signal
        )

      return {
        key,
        title: item.text,
        questions: questionItems.map(question => ({
          key: `${key}/questions/${question.id}`,
          text: question.text
        }))
      }
    })

    return Promise.all(sectionRequests)
  }
}
