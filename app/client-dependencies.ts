import {
  createChurchPreceptQuestionsApi,
  createChurchPreceptsApi
} from '@api/church-precepts'
import {
  createCommandmentQuestionsApi,
  createCommandmentsApi
} from '@api/commandments'
import { createDutiesApi, createDutyQuestionsApi } from '@api/duties'
import { createExaminationCatalogApi } from '@api/examination-catalog'
import { createGospelSayingQuestionsApi } from '@api/gospel-saying-questions'
import { createGospelSayingsApi } from '@api/gospel-sayings'
import { createOrderOfPenanceApi } from '@api/order-of-penance'
import { createPrepQuestionsApi } from '@api/prep-questions'
import {
  createSocialTeachingQuestionsApi,
  createSocialTeachingThemesApi
} from '@api/social-teaching'
import { createStateOfLifeCategoriesApi } from '@api/state-of-life-categories'
import { createStateOfLifeExaminationApi } from '@api/state-of-life-examination'
import { createStatesOfLifeApi } from '@api/states-of-life'
import { createExaminationCatalogService } from '@services/examination-catalog'
import { createChurchPreceptsContentService } from '@services/examination-types/church-precepts'
import { createCommandmentsContentService } from '@services/examination-types/commandments'
import { createOrderOfPenanceContentService } from '@services/examination-types/order-of-penance'
import { createSocialTeachingThemesContentService } from '@services/examination-types/social-teaching-themes'
import { createStateOfLifeExaminationContentService } from '@services/examination-types/state-of-life-examination'
import { createStateOfLifeCatalogService } from '@services/state-of-life-choices'
import { createExaminationSession } from './examination/session/redux-session'
import { createAxiosClient } from './http/axios-client'
import { createApiClient } from './http/client'
import type { HttpClient } from './http/http-client'
import { mariaApiBaseUrl } from './maria-api'

export function createClientDependencies(httpClient: HttpClient) {
  const apiClient = createApiClient(httpClient)

  const examinationCatalogService = createExaminationCatalogService({
    examinationCatalogApi: createExaminationCatalogApi(apiClient)
  })

  const examinationContentServices = {
    commandments: createCommandmentsContentService({
      commandmentsApi: createCommandmentsApi(apiClient),
      commandmentQuestionsApi: createCommandmentQuestionsApi(apiClient)
    }),
    'church-precepts': createChurchPreceptsContentService({
      churchPreceptsApi: createChurchPreceptsApi(apiClient),
      churchPreceptQuestionsApi: createChurchPreceptQuestionsApi(apiClient)
    }),
    'social-teaching-themes': createSocialTeachingThemesContentService({
      socialTeachingThemesApi: createSocialTeachingThemesApi(apiClient),
      socialTeachingQuestionsApi: createSocialTeachingQuestionsApi(apiClient)
    }),
    'order-of-penance': createOrderOfPenanceContentService({
      orderOfPenanceApi: createOrderOfPenanceApi(apiClient),
      prepQuestionsApi: createPrepQuestionsApi(apiClient),
      gospelSayingsApi: createGospelSayingsApi(apiClient),
      gospelSayingQuestionsApi: createGospelSayingQuestionsApi(apiClient)
    }),
    'state-of-life-examination': createStateOfLifeExaminationContentService({
      stateOfLifeExaminationApi: createStateOfLifeExaminationApi(apiClient),
      dutiesApi: createDutiesApi(apiClient),
      dutyQuestionsApi: createDutyQuestionsApi(apiClient)
    })
  }

  const stateOfLifeCatalogService = createStateOfLifeCatalogService({
    stateOfLifeCategoriesApi: createStateOfLifeCategoriesApi(apiClient),
    statesOfLifeApi: createStatesOfLifeApi(apiClient)
  })

  return {
    examinationCatalogService,
    examinationContentServices,
    stateOfLifeCatalogService,
    examinationSession: createExaminationSession()
  }
}

export type ClientDependencies = ReturnType<typeof createClientDependencies>

export const clientDependencies = createClientDependencies(
  createAxiosClient(mariaApiBaseUrl)
)
