import { createApplication } from "./composition";
import { createAxiosClient } from "./http/axios-client";
import { mariaApiBaseUrl } from "./maria-api";

export const application = createApplication(
	createAxiosClient(mariaApiBaseUrl),
);
