// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
	compatibilityDate: '2024-11-01',
	devtools: {
		enabled: true,

		timeline: {
			enabled: true,
		},
	},

	ssr: true,

	modules: ['@nuxt/ui'],
	css: ['~/assets/css/main.css'],

	icon: {
		serverBundle: 'local',
	},

	ui: {
		colorMode: false,
	},
	runtimeConfig: {
		public: {
			baseURL: process.env.BASE_URL,
		},
	},
})
