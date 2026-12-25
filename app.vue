<template>
  <NuxtRouteAnnouncer />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<script setup>
useHead({
  titleTemplate: (title) => title ? `${title} - Pierre-Paul Lefebvre` : 'Pierre-Paul Lefebvre',
})
</script>
