import type { GospelSayingQuestionsApi } from '@api/gospel-saying-questions'
import type { GospelSayingsApi } from '@api/gospel-sayings'
import type { OrderOfPenanceApi } from '@api/order-of-penance'
import type { PrepQuestionsApi } from '@api/prep-questions'
import type { ExaminationContentService } from '../../examination-content'

export function createOrderOfPenanceContentService({
  orderOfPenanceApi,
  prepQuestionsApi,
  gospelSayingsApi,
  gospelSayingQuestionsApi
}: {
  orderOfPenanceApi: OrderOfPenanceApi
  prepQuestionsApi: PrepQuestionsApi
  gospelSayingsApi: GospelSayingsApi
  gospelSayingQuestionsApi: GospelSayingQuestionsApi
}): ExaminationContentService {
  return async (path, signal) => {
    const { prepQuestionsPath, gospelSayingsPath } =
      await orderOfPenanceApi.get(path, signal)

    const [prep, gospelSections] = await Promise.all([
      prepQuestionsApi.list(prepQuestionsPath, signal),
      gospelSayingsApi.list(gospelSayingsPath, signal).then(gospel => {
        const sectionRequests = gospel.map(async item => {
          const key = `${gospelSayingsPath}/${item.id}`

          const questionItems =
            await gospelSayingQuestionsApi.listForGospelSaying(
              gospelSayingsPath,
              item.id,
              signal
            )

          return {
            key,
            title: item.text,
            ...(item.citation === undefined ? {} : { citation: item.citation }),
            questions: questionItems.map(question => ({
              key: `${key}/questions/${question.id}`,
              text: question.text
            }))
          }
        })

        return Promise.all(sectionRequests)
      })
    ])

    return prep.length > 0 || gospelSections.length > 0
      ? [
          {
            key: prepQuestionsPath,
            title: 'Introductory questions',
            questions: prep.map(question => ({
              key: `${prepQuestionsPath}/${question.id}`,
              text: question.text
            }))
          },
          ...gospelSections
        ]
      : []
  }
}
