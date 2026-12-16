import {
	createChurchPreceptQuestionsApi,
	createChurchPreceptsApi,
} from "@api/church-precepts";
import {
	createCommandmentQuestionsApi,
	createCommandmentsApi,
} from "@api/commandments";
import { createDutiesApi, createDutyQuestionsApi } from "@api/duties";
import { createExaminationCatalogApi } from "@api/examination-catalog";
import { createGospelSayingQuestionsApi } from "@api/gospel-saying-questions";
import { createGospelSayingsApi } from "@api/gospel-sayings";
import { createOrderOfPenanceApi } from "@api/order-of-penance";
import { createPrepQuestionsApi } from "@api/prep-questions";
import {
	createSocialTeachingQuestionsApi,
	createSocialTeachingThemesApi,
} from "@api/social-teaching";
import { createStateOfLifeCategoriesApi } from "@api/state-of-life-categories";
import { createStateOfLifeExaminationApi } from "@api/state-of-life-examination";
import { createStatesOfLifeApi } from "@api/states-of-life";
import { createExaminationCatalogService } from "@services/examination-catalog";
import { createExaminationContentService } from "@services/examination-content";
import { createChurchPreceptsContentService } from "@services/examination-types/church-precepts";
import { createCommandmentsContentService } from "@services/examination-types/commandments";
import { createOrderOfPenanceContentService } from "@services/examination-types/order-of-penance";
import { createSocialTeachingThemesContentService } from "@services/examination-types/social-teaching-themes";
import { createStateOfLifeExaminationContentService } from "@services/examination-types/state-of-life-examination";
import { createStateOfLifeCatalogService } from "@services/state-of-life-choices";
import { createAxiosClient } from "./http/axios-client";
import { createApiClient } from "./http/client";
import { mariaApiBaseUrl } from "./maria-api";

const apiClient = createApiClient(createAxiosClient(mariaApiBaseUrl));
const churchPreceptsApi = createChurchPreceptsApi(apiClient);
const churchPreceptQuestionsApi = createChurchPreceptQuestionsApi(apiClient);
const prepQuestionsApi = createPrepQuestionsApi(apiClient);
const gospelSayingsApi = createGospelSayingsApi(apiClient);
const gospelSayingQuestionsApi = createGospelSayingQuestionsApi(apiClient);
const orderOfPenanceApi = createOrderOfPenanceApi(apiClient);
const socialTeachingThemesApi = createSocialTeachingThemesApi(apiClient);
const socialTeachingQuestionsApi = createSocialTeachingQuestionsApi(apiClient);
const stateOfLifeCategoriesService = createStateOfLifeCategoriesApi(apiClient);
const stateOfLifeExaminationApi = createStateOfLifeExaminationApi(apiClient);
const dutiesApi = createDutiesApi(apiClient);
const dutyQuestionsApi = createDutyQuestionsApi(apiClient);
const statesOfLifeService = createStatesOfLifeApi(apiClient);
const examinationCatalogApi = createExaminationCatalogApi(apiClient);
const commandmentsApi = createCommandmentsApi(apiClient);
const commandmentQuestionsApi = createCommandmentQuestionsApi(apiClient);

export const { loadExaminationCatalog } = createExaminationCatalogService({
	examinationCatalogApi,
});

export const { loadExamination } = createExaminationContentService({
	services: {
		commandments: createCommandmentsContentService({
			commandmentsApi,
			commandmentQuestionsApi,
		}),
		"church-precepts": createChurchPreceptsContentService({
			churchPreceptsApi,
			churchPreceptQuestionsApi,
		}),
		"social-teaching-themes": createSocialTeachingThemesContentService({
			socialTeachingThemesApi,
			socialTeachingQuestionsApi,
		}),
		"order-of-penance": createOrderOfPenanceContentService({
			orderOfPenanceApi,
			prepQuestionsApi,
			gospelSayingsApi,
			gospelSayingQuestionsApi,
		}),
		"state-of-life-examination": createStateOfLifeExaminationContentService({
			stateOfLifeExaminationApi,
			dutiesApi,
			dutyQuestionsApi,
		}),
	},
});

export const { loadStateOfLifeCatalog } = createStateOfLifeCatalogService({
	stateOfLifeCategoriesService,
	statesOfLifeService,
});
