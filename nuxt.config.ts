import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  future: {
    compatibilityVersion: 4,
  },
  compatibilityDate: '2024-04-03',
  app: {
    head: {
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' }
      ],
      link: [
        { rel: 'icon', type: 'image/png', href: '/square-logo.png' }
      ],
      // Sets the theme before the styles load, so dark mode does not flash.
      script: [
        {
          tagPriority: 'critical',
          innerHTML: `(() => {
  let saved = null;
  try { saved = localStorage.getItem('theme'); } catch {}
  document.documentElement.dataset.theme = saved || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
})();`,
        },
      ],
    },
  },
  css: ['~/assets/css/site.css'],
  runtimeConfig: {
    public: {
      version: 'dev',
    },
  },
  modules: [
    '@nuxt/content',
    '@nuxtjs/i18n',
  ],
  i18n: {
    baseUrl: 'https://pierre-paul.com',
    locales: [
      {
        name: 'English',
        code: 'en',
        language: 'en-CA',
        file: 'en-CA.js',
      },
      {
        name: 'Français',
        code: 'fr',
        language: 'fr-CA',
        file: 'fr-CA.js',
      },
    ],
    defaultLocale: 'en',
    lazy: true,
    langDir: '../locales/',
    strategy: 'prefix_except_default',
  },
  content: {
    components: true,
    markdown: {
      anchorLinks: false,
    },
    highlight: {
      theme: {
        default: 'github-light',
        dark: 'github-dark',
      },
      langs: [
        'python',
        'php',
        'bash',
        'md',
        'typescript'
      ]
    }
  },
})
