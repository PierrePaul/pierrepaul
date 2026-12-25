<template>
  <NuxtLayout>
    <div class="wrap error-page">
      <h1>{{ title }}</h1>
      <p><a class="btn" :href="localePath({ name: 'index' })">{{ $t('errors.home') }}</a></p>
      <img src="/cake1.jpg" alt="" width="400">
    </div>
  </NuxtLayout>
</template>

<script setup>
const props = defineProps({ error: Object })
const { t, locale } = useI18n()
const localePath = useLocalePath()
const title = computed(() => t(props.error?.statusCode === 404 ? 'errors.not_found' : 'errors.other'))

useHead({
  title,
  titleTemplate: '%s - Pierre-Paul Lefebvre',
  htmlAttrs: { lang: () => `${locale.value}-CA` },
  meta: [{ name: 'robots', content: 'noindex' }],
})
</script>
