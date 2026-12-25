<template>
  <button class="theme" type="button" :aria-label="label" :title="label" @click="toggle">
    <svg class="od-icon" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" /></svg>
  </button>
</template>

<script setup>
const { t } = useI18n()
// The inline script in nuxt.config.ts picks the theme, the server does not know it.
const theme = ref('light')
const label = computed(() => t(theme.value === 'dark' ? 'nav.toLight' : 'nav.toDark'))
let system

const saved = () => {
  try { return localStorage.getItem('theme') } catch { return null }
}
const apply = (value) => {
  theme.value = value
  document.documentElement.dataset.theme = value
}
const toggle = () => {
  apply(theme.value === 'dark' ? 'light' : 'dark')
  try { localStorage.setItem('theme', theme.value) } catch {}
}
const followSystem = () => {
  if (!saved()) apply(system.matches ? 'dark' : 'light')
}

onMounted(() => {
  theme.value = document.documentElement.dataset.theme
  system = matchMedia('(prefers-color-scheme: dark)')
  system.addEventListener('change', followSystem)
})
onBeforeUnmount(() => system?.removeEventListener('change', followSystem))
</script>
