<template>
  <figure class="video">
    <iframe
      v-if="playing"
      ref="frame"
      :src="`https://www.youtube-nocookie.com/embed/${id}?rel=0&autoplay=1`"
      :title="title || 'YouTube'"
      allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
      referrerpolicy="strict-origin-when-cross-origin"
    />
    <button v-else class="play" type="button" :aria-label="title ? $t('post.playTitle', { title }) : undefined" @click="play">
      <img v-if="poster" :src="poster" width="1280" height="720" alt="">
      <span class="play-mark"><svg class="od-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3l15 9-15 9z" fill="currentColor" /></svg>{{ $t('post.play') }}</span>
    </button>
    <figcaption class="meta">{{ $t('post.videoNote') }} <a :href="`https://www.youtube.com/watch?v=${id}`">{{ $t('post.watch') }}</a></figcaption>
  </figure>
</template>

<script setup>
defineProps({ id: String, title: String, poster: String })
const playing = ref(false)
const frame = ref()

const play = async () => {
  playing.value = true
  await nextTick()
  frame.value.focus()
}
</script>
