import { createStateOfLifeCatalog } from "./examination/data/api";
import { createExaminationData } from "./examination/data/content";
import { createAxiosClient } from "./http/axios-client";
import { createApiClient } from "./http/client";
import { mariaApiBaseUrl } from "./maria-api";
import {
	createChurchPreceptQuestionsService,
	createChurchPreceptsService,
} from "./services/church-precepts";
import {
	createCommandmentQuestionsService,
	createCommandmentsService,
} from "./services/commandments";
import {
	createDutiesService,
	createDutyQuestionsService,
} from "./services/duties";
import { createExaminationCatalogService } from "./services/examination-catalog";
import { createGospelSayingQuestionsService } from "./services/gospel-saying-questions";
import { createGospelSayingsService } from "./services/gospel-sayings";
import { createOrderOfPenanceService } from "./services/order-of-penance";
import { createPrepQuestionsService } from "./services/prep-questions";
import {
	createSocialTeachingQuestionsService,
	createSocialTeachingThemesService,
} from "./services/social-teaching";
import { createStateOfLifeCategoriesService } from "./services/state-of-life-categories";
import { createStateOfLifeExaminationService } from "./services/state-of-life-examination";
import { createStatesOfLifeService } from "./services/states-of-life";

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

export const { loadExamination, loadExaminationCatalog } =
	createExaminationData({
		churchPreceptsService,
		churchPreceptQuestionsService,
		prepQuestionsService,
		gospelSayingQuestionsService,
		orderOfPenanceService,
		stateOfLifeExaminationService,
		gospelSayingsService,
		socialTeachingThemesService,
		socialTeachingQuestionsService,
		dutiesService,
		dutyQuestionsService,
		examinationCatalogService,
		commandmentsService,
		commandmentQuestionsService,
	});
export const { loadStateOfLifeCatalog } = createStateOfLifeCatalog({
	stateOfLifeCategoriesService,
	statesOfLifeService,
});
export { stateOfLifeCategoriesService };
