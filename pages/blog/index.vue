<template>
  <div class="wrap">
    <div class="archive-head">
      <h1>{{ $t('blog.title') }}</h1>
      <p class="lead">{{ $t('blog.lead', totals) }}</p>
    </div>
    <div class="filters">
      <div class="search">
        <label for="q">{{ $t('blog.search') }}</label>
        <input id="q" ref="searchBox" v-model="search" type="search" autocomplete="off">
      </div>
      <div class="topics" role="group" :aria-label="$t('blog.topic')">
        <button
          v-for="item in topicButtons"
          :key="item.key"
          type="button"
          :aria-pressed="item.key === topic"
          @click="topic = item.key"
        >{{ item.key ? $t(`blog.topics.${item.key}`) : $t('blog.all') }}<span>{{ item.count }}</span></button>
      </div>
    </div>
    <p class="meta found" role="status">{{ found.length === mine.length ? $t('blog.found', { total: mine.length }) : $t('blog.foundSome', { count: found.length, total: mine.length }) }}</p>
    <div v-if="!found.length" class="none">
      <h2>{{ $t('blog.noneTitle') }}</h2>
      <p>{{ $t('blog.none') }}</p>
      <div>
        <button class="btn" type="button" @click="clear">{{ $t('blog.clear') }}</button>
        <NuxtLink v-if="foundElsewhere" class="second" :to="{ path: localePath('blog', other), query: { q: search || undefined, topic: topic || undefined } }">{{ $t('blog.other', { count: foundElsewhere }) }}</NuxtLink>
      </div>
    </div>
    <div class="archive">
      <section v-for="[year, posts] in years" :key="year" class="year">
        <div class="year-head">
          <h2>{{ year }}</h2>
          <p v-if="isOutdated(year)" class="meta">{{ $t('blog.outdated', { year }) }}</p>
        </div>
        <PostList :posts="posts" topics />
      </section>
    </div>
  </div>
</template>

<script setup>
const { locale, t } = useI18n()
const localePath = useLocalePath()
const route = useRoute()
const other = locale.value === 'fr' ? 'en' : 'fr'

usePageSeo({ title: t('blog.name'), description: t('seo.blog') })

const { data: all } = await usePosts()

// Set by the link to the other language, so a search survives the switch.
const search = ref(String(route.query.q ?? ''))
const topic = ref(postTopics.includes(route.query.topic) ? route.query.topic : '')
const searchBox = ref()

// Ignore case and accents, so "evenement" finds "événement".
const plain = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

const posts = computed(() => (all.value ?? []).map(post => ({
  ...post,
  text: plain([post.date, post.title, post.teaser, ...post.topics.map(key => t(`blog.topics.${key}`))].join(' ')),
})))
const mine = computed(() => posts.value.filter(post => post.language === locale.value))
const totals = computed(() => ({
  en: posts.value.filter(post => post.language === 'en').length,
  fr: posts.value.filter(post => post.language === 'fr').length,
}))
const matches = computed(() => {
  const words = plain(search.value).split(/\s+/).filter(Boolean)
  return posts.value.filter(post => (!topic.value || post.topics.includes(topic.value)) && words.every(word => post.text.includes(word)))
})
const found = computed(() => matches.value.filter(post => post.language === locale.value))
const foundElsewhere = computed(() => matches.value.length - found.value.length)
const topicButtons = computed(() => ['', ...postTopics]
  .map(key => ({ key, count: mine.value.filter(post => !key || post.topics.includes(key)).length }))
  .filter(({ key, count }) => count || key === topic.value))
const years = computed(() => {
  const groups = new Map()
  for (const post of found.value) {
    const year = post.date.slice(0, 4)
    groups.set(year, [...(groups.get(year) ?? []), post])
  }
  return [...groups]
})

const clear = () => {
  search.value = ''
  topic.value = ''
  searchBox.value.focus()
}
</script>
