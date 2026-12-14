import { mariaApiBaseUrl } from "../maria-api";
import { createAxiosClient } from "./axios-client";

export const httpClient = createAxiosClient(mariaApiBaseUrl);
