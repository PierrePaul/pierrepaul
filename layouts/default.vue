<template>
  <div id="top">
    <a class="skip" href="#main">{{ $t('nav.skip') }}</a>

    <header class="top">
      <div class="wrap">
        <NuxtLink class="brand" :to="home(isHome ? '#top' : '')">Pierre-Paul Lefebvre</NuxtLink>
        <nav class="nav" :aria-label="$t('nav.label')">
          <NuxtLink
            v-for="item in items"
            :key="item.name"
            :to="item.to"
            :aria-current="item.current ? 'true' : undefined"
          >{{ $t(`nav.${item.name}`) }}</NuxtLink>
        </nav>
        <div class="switches">
          <ThemeButton />
          <NuxtLink class="lang" :to="otherPath || switchLocalePath(other.code)" :lang="other.code" :hreflang="other.language">{{ other.name }}</NuxtLink>
        </div>
      </div>
    </header>

    <main id="main" tabindex="-1">
      <slot />
    </main>

    <footer class="foot">
      <div class="wrap meta">
        <a :href="versionUrl">{{ version === 'dev' ? version : `v${version.slice(0, 7)}` }}</a>
        <NuxtLink :to="{ hash: '#top' }">{{ $t('nav.backTop') }}</NuxtLink>
      </div>
    </footer>
  </div>
</template>

<script setup>
// Posts exist in one language, so they say where the language link goes.
defineProps({ otherPath: String })

const { locale, locales } = useI18n()
const localePath = useLocalePath()
const switchLocalePath = useSwitchLocalePath()
const route = useRoute()
const section = useHomeSection()

const other = computed(() => locales.value.find(item => item.code !== locale.value))
const routeName = computed(() => route.name?.toString() ?? '')
const isHome = computed(() => routeName.value.startsWith('index'))
const isBlog = computed(() => routeName.value.startsWith('blog'))
const home = hash => localePath({ name: 'index', hash })

const items = computed(() => [
  { name: 'work', id: 'work' },
  { name: 'openSource', id: 'open-source' },
  { name: 'writing', id: 'writing' },
  { name: 'path', id: 'path' },
  { name: 'contact', id: 'contact' },
].map(({ name, id }) => {
  const blog = name === 'writing' && !isHome.value
  return {
    name,
    to: blog ? localePath('blog') : home(`#${id}`),
    current: blog ? isBlog.value : isHome.value && section.value === id,
  }
}))

const version = useRuntimeConfig().public.version
const versionUrl = `https://github.com/PierrePaul/pierrepaul${version === 'dev' ? '' : `/commit/${version}`}`

// The router scrolls to the section, but leaves keyboard focus on the link.
watch(() => route.hash, (hash) => {
  const target = hash && document.getElementById(hash.slice(1))
  if (!target) return
  if (!target.hasAttribute('tabindex')) target.tabIndex = -1
  target.focus({ preventScroll: true })
}, { flush: 'post' })
</script>
