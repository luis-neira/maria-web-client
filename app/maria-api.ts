const baseUrl = import.meta.env.VITE_MARIA_API_BASE_URL || ''

export const mariaApiBaseUrl = baseUrl.replace(/\/+$/, '')
