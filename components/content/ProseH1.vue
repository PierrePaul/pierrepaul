<template>
  <h2 :id="id"><slot /></h2>
</template>

<script setup>
// The page title is the only h1. Some old posts use h1 for their sections.
defineProps({ id: String })
</script>
