// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  build: {
    transpile: ["vuetify"],
  },
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: [
    "nuxt-vue3-google-login",
    "@bootstrap-vue-next/nuxt",
    "@pinia/nuxt",
    // "vue-sweetalert2/nuxt",
  ],
  googleLogin: {
    clientId: process.env.GOOGLE_CLIENT_ID,
  },
  css: ["bootstrap/dist/css/bootstrap.min.css"],
  runtimeConfig: {
    public: {
      googleClientId: process.env.GOOGLE_CLIENT_ID,
      apiUrl: process.env.API_URL,
    },
  },
});
