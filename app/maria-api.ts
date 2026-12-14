const baseUrl =
	import.meta.env.VITE_MARIA_API_BASE_URL || "http://localhost:3000";

export const mariaApiBaseUrl = baseUrl.replace(/\/+$/, "");
