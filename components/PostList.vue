<template>
  <ol class="posts">
    <li v-for="post in posts" :key="post.slug">
      <time class="meta" :datetime="post.date">{{ post.date }}</time>
      <div>
        <NuxtLink :to="postPath(post)">{{ post.title }}</NuxtLink>
        <p v-if="post.teaser">{{ post.teaser }}</p>
        <p v-if="topics && post.topics?.length" class="topic">{{ post.topics.map(topic => $t(`blog.topics.${topic}`)).join(', ') }}</p>
      </div>
    </li>
  </ol>
</template>

<script setup>
defineProps({ posts: { type: Array, required: true }, topics: Boolean })
</script>
