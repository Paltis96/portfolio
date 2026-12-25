// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  app: {
    head: {
      title: 'Portfolio',
      viewport: 'width=device-width, initial-scale=1',
    }
  },
  compatibilityDate: '2025-05-15',
  site: {
    url: 'https://dkov.xyz',
    name: 'Denys Kovshun — Fullstack GIS developer',
  },
  // build the pages ahead of time so Netlify serves them as files, without a function start
  nitro: {
    prerender: {
      autoSubfolderIndex: false,
      routes: ['/', '/projects', '/uk', '/uk/projects', '/sitemap.xml'],
    },
  },
  sitemap: { discoverImages: false },
  // keep the CSS inside the page, so nothing has to load before the first paint
  features: { inlineStyles: true },
  devtools: { enabled: true },
  modules: [
    '@nuxt/icon',
    '@nuxt/ui',
    '@nuxt/image',
    '@nuxt/eslint',
    '@nuxtjs/i18n',
    '@nuxt/content',
    "@nuxtjs/robots",
    "@nuxtjs/sitemap"
  ],
  css: ['~/assets/css/main.css'],
  i18n: {
    locales: [
      { code: 'en', name: 'English', language: 'en', file: 'en.json' },
      { code: 'uk', name: 'Ukrainian', language: 'uk', file: 'uk.json' }
    ], bundle: {
      optimizeTranslationDirective: false,
    },
    defaultLocale: 'en',
    detectBrowserLanguage: false,
    baseUrl: 'https://dkov.xyz',
  }, icon: {
    // keep icons at text size, not Nuxt UI's larger button icons
    cssLayer: '',
    serverBundle: {
      collections: ['lucide', 'ri', 'simple-icons', 'circle-flags', 'simple-line-icons', 'gis']
    },
    clientBundle: {
      icons: [
        "lucide:moon",
        "lucide:sun",
        "circle-flags:lang-uk",
        "circle-flags:lang-en",
        "lucide:file",
        "lucide:arrow-right",
        "simple-icons:python",
        "simple-icons:javascript",
        "simple-icons:typescript",
        "simple-icons:geopandas",
        "simple-icons:gdal",
        "simple-icons:postgresql",
        "simple-icons:mysql",
        "simple-icons:duckdb",
        "simple-icons:googlebigquery",
        "simple-icons:fastapi",
        "simple-icons:react",
        "simple-icons:vuedotjs",
        "simple-icons:leaflet",
        "simple-icons:mapbox",
        "simple-icons:cesium",
        "simple-icons:qgis",
        "simple-icons:arcgis",
        "simple-icons:microsoftazure",
        "ri:linkedin-line",
        "ri:github-line",
        'simple-line-icons:map',
        'simple-line-icons:rocket',
        'lucide:laptop',
        'lucide:github',
        'lucide:languages'
      ],
      scan: true,
      includeCustomCollections: true,
      sizeLimitKb: 256,
    }
  }
})