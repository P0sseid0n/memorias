import type { NitroFetchOptions, NitroFetchRequest } from 'nitropack'

export const useApi = <T>(url: string, options?: NitroFetchOptions<NitroFetchRequest>) => {
	const baseURL = useRuntimeConfig().app.baseURL

	return $fetch<T>(url, {
		...options,
		baseURL,
	})
}
