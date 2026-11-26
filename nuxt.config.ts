import pkg from "./package.json" with { type: "json" }

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: "2026-11-22",
  css: ["~/assets/css/main.css"],

  devtools: { enabled: true, timeline: { enabled: true } },

  modules: ["@nuxt/ui", "qarpeo"],

  // Enable Cloudflare edge primitives:
  qarpeo: {
    workerName: "links",
    kv: true, // Cloudflare KV distributed key-value storage
  },

  runtimeConfig: { public: { version: pkg.version } },

  vite: {
    ssr: {
      noExternal: ["vue-router"],
    },
    define: {
      // Guard against SSR runtime errors from packages that reference
      // Vue compile-time defines in their CJS/ESM output (e.g. vue-router 5.5.2).
      __VUE_OPTIONS_API__: true,
      __VUE_PROD_DEVTOOLS__: false,
      __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: false,
    },
  },
})
