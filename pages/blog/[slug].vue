<template>
  <NuxtLayout name="default" :other-path="otherPath">
    <article :lang="article.language">
      <header class="article-head wrap">
        <NuxtLink class="back" :to="localePath('blog')">{{ $t('post.back') }}</NuxtLink>
        <h1>{{ article.title }}</h1>
        <div class="article-facts meta">
          <time :datetime="date">{{ date }}</time>
          <span>{{ $t('post.readTime', { count: minutes }) }}</span>
          <span v-if="article.category">{{ article.category }}</span>
        </div>
      </header>
      <figure v-if="article.cover" class="cover wrap">
        <a :href="article.cover" target="_blank" rel="noopener"><img :src="article.cover" :alt="article.coverAlt || $t('post.cover')"></a>
        <figcaption v-if="credit" class="meta">
          <a v-if="article.pictureCopyrights" :href="article.pictureCopyrights">{{ credit }}</a>
          <template v-else>{{ credit }}</template>
        </figcaption>
      </figure>
      <div class="article-body wrap">
        <details v-if="toc.length > 1" ref="tocBox" class="toc" open>
          <summary>{{ $t('post.toc') }}</summary>
          <ol>
            <li v-for="link in toc" :key="link.id">
              <NuxtLink :to="{ hash: `#${link.id}` }" :aria-current="link.id === current ? 'true' : undefined">{{ link.text }}</NuxtLink>
            </li>
          </ol>
        </details>
        <ContentRenderer class="prose" :value="article" />
      </div>
    </article>

    <section v-if="more.length" class="section">
      <div class="wrap">
        <div class="section-head"><h2>{{ $t('post.more') }}</h2></div>
        <PostList :posts="more" />
      </div>
    </section>

    <section class="contact reply">
      <div class="wrap">
        <h2>{{ $t('post.replyTitle') }}</h2>
        <div>
          <p>{{ $t('post.replyText') }}</p>
          <div class="row">
            <NuxtLink :to="localePath({ name: 'index', hash: '#contact' })">{{ $t('post.reply') }}</NuxtLink>
            <a rel="me" href="https://mastodon.social/@pierrepaul">Mastodon</a>
            <a href="https://www.linkedin.com/in/pierrepaull/">LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  </NuxtLayout>
</template>

<script setup>
// The page renders the layout itself, to tell it where the language link goes.
definePageMeta({ layout: false })

const route = useRoute()
const localePath = useLocalePath()
const [{ data: article }, { data: posts }] = await Promise.all([
  useAsyncData(`blog-${route.params.slug}`, () => queryContent('blog')
    .where({ slug: route.params.slug, status: 'published' })
    .find()
    .then(([post]) => post ?? null)),
  usePosts(),
])

if (!article.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { language, translation } = article.value
const date = String(article.value.date).slice(0, 10)
const minutes = readingMinutes(article.value.body)
const toc = article.value.body?.toc?.links ?? []
const credit = article.value.pictureCopyrightsText || article.value.pictureCopyrights
const otherLanguage = language === 'fr' ? 'en' : 'fr'
const otherPath = translation
  ? postPath({ slug: translation, language: otherLanguage })
  : localePath('blog', otherLanguage)
const more = computed(() => (posts.value ?? []).filter(post => post.language === language && post.slug !== article.value.slug).slice(0, 3))

usePageSeo({
  title: article.value.title,
  description: postSummary(article.value),
  image: article.value.cover,
  path: postPath(article.value),
  published: article.value.date,
  lang: language,
})

// The section list stays open beside the text and folds up on smaller screens.
const tocBox = ref()
const current = ref('')
let wide
const fold = () => {
  if (tocBox.value) tocBox.value.open = wide.matches
}
const markSection = () => {
  const line = document.querySelector('.top').offsetHeight + 80
  current.value = toc.findLast(({ id }) => document.getElementById(id)?.getBoundingClientRect().top <= line)?.id ?? ''
}

onMounted(() => {
  if (!toc.length) return
  wide = matchMedia('(min-width: 1100px)')
  wide.addEventListener('change', fold)
  fold()
  addEventListener('scroll', markSection, { passive: true })
  markSection()
})
onBeforeUnmount(() => {
  wide?.removeEventListener('change', fold)
  removeEventListener('scroll', markSection)
})
</script>
