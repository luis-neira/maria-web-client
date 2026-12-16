import {
	createChurchPreceptQuestionsService,
	createChurchPreceptsService,
} from "./api/church-precepts";
import {
	createCommandmentQuestionsService,
	createCommandmentsService,
} from "./api/commandments";
import { createDutiesService, createDutyQuestionsService } from "./api/duties";
import { createExaminationCatalogService } from "./api/examination-catalog";
import { createGospelSayingQuestionsService } from "./api/gospel-saying-questions";
import { createGospelSayingsService } from "./api/gospel-sayings";
import { createOrderOfPenanceService } from "./api/order-of-penance";
import { createPrepQuestionsService } from "./api/prep-questions";
import {
	createSocialTeachingQuestionsService,
	createSocialTeachingThemesService,
} from "./api/social-teaching";
import { createStateOfLifeCategoriesService } from "./api/state-of-life-categories";
import { createStateOfLifeExaminationService } from "./api/state-of-life-examination";
import { createStatesOfLifeService } from "./api/states-of-life";
import { createChurchPreceptsContentService } from "./examination/services/church-precepts";
import { createCommandmentsContentService } from "./examination/services/commandments";
import { createExaminationCatalog } from "./examination/services/examination-catalog";
import { createExaminationContent } from "./examination/services/examination-content";
import { createOrderOfPenanceContentService } from "./examination/services/order-of-penance";
import { createSocialTeachingThemesContentService } from "./examination/services/social-teaching-themes";
import { createStateOfLifeCatalog } from "./examination/services/state-of-life-choices";
import { createStateOfLifeExaminationContentService } from "./examination/services/state-of-life-examination";
import { createAxiosClient } from "./http/axios-client";
import { createApiClient } from "./http/client";
import { mariaApiBaseUrl } from "./maria-api";

const apiClient = createApiClient(createAxiosClient(mariaApiBaseUrl));
const churchPreceptsService = createChurchPreceptsService(apiClient);
const churchPreceptQuestionsService =
	createChurchPreceptQuestionsService(apiClient);
const prepQuestionsService = createPrepQuestionsService(apiClient);
const gospelSayingQuestionsService =
	createGospelSayingQuestionsService(apiClient);
const orderOfPenanceService = createOrderOfPenanceService(apiClient);
const stateOfLifeExaminationService =
	createStateOfLifeExaminationService(apiClient);
const gospelSayingsService = createGospelSayingsService(apiClient);
const socialTeachingThemesService =
	createSocialTeachingThemesService(apiClient);
const socialTeachingQuestionsService =
	createSocialTeachingQuestionsService(apiClient);
const stateOfLifeCategoriesService =
	createStateOfLifeCategoriesService(apiClient);
const dutiesService = createDutiesService(apiClient);
const dutyQuestionsService = createDutyQuestionsService(apiClient);
const statesOfLifeService = createStatesOfLifeService(apiClient);
const examinationCatalogService = createExaminationCatalogService(apiClient);
const commandmentsService = createCommandmentsService(apiClient);
const commandmentQuestionsService =
	createCommandmentQuestionsService(apiClient);

export const { loadExaminationCatalog } = createExaminationCatalog({
	examinationCatalogService,
});

export const { loadExamination } = createExaminationContent({
	services: {
		commandments: createCommandmentsContentService({
			commandmentsService,
			commandmentQuestionsService,
		}),
		"church-precepts": createChurchPreceptsContentService({
			churchPreceptsService,
			churchPreceptQuestionsService,
		}),
		"social-teaching-themes": createSocialTeachingThemesContentService({
			socialTeachingThemesService,
			socialTeachingQuestionsService,
		}),
		"order-of-penance": createOrderOfPenanceContentService({
			orderOfPenanceService,
			prepQuestionsService,
			gospelSayingsService,
			gospelSayingQuestionsService,
		}),
		"state-of-life-examination": createStateOfLifeExaminationContentService({
			stateOfLifeExaminationService,
			dutiesService,
			dutyQuestionsService,
		}),
	},
});

export const { loadStateOfLifeCatalog } = createStateOfLifeCatalog({
	stateOfLifeCategoriesService,
	statesOfLifeService,
});
