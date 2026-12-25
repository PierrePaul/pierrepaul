<template>
  <div>
    <section class="hero wrap">
      <h1>{{ $t('home.heroTitle') }}</h1>
      <p class="lead">{{ $t('home.heroLead') }}</p>
      <div class="actions">
        <NuxtLink class="btn" :to="{ hash: '#work' }">{{ $t('home.heroCta') }}</NuxtLink>
        <NuxtLink class="plain" :to="{ hash: '#contact' }">{{ $t('home.heroContact') }}</NuxtLink>
      </div>
      <dl class="card">
        <div><dt class="meta">{{ $t('home.cardNow') }}</dt><dd>{{ $t('home.cardNowV') }}</dd></div>
        <div><dt class="meta">{{ $t('home.cardRel') }}</dt><dd><a href="https://www.drupal.org/project/canvas_component_roles">Canvas Component Roles</a></dd></div>
        <div v-if="mine[0]"><dt class="meta">{{ $t('home.cardPost', { date: mine[0].date }) }}</dt><dd><NuxtLink :to="postPath(mine[0])">{{ mine[0].title }}</NuxtLink></dd></div>
      </dl>
    </section>

    <section id="work" class="section">
      <div class="wrap">
        <div class="section-head">
          <h2>{{ $t('home.workTitle') }}</h2>
          <p>{{ $t('home.workIntro') }}</p>
        </div>
        <div>
          <article class="feature">
            <figure class="plate plate-gallery">
              <img :src="banqSites[activeBanq].src" width="1200" height="648" :alt="$t(`home.${banqSites[activeBanq].alt}`)">
              <div class="plate-thumbs" role="group" :aria-label="$t('home.banqSitesNav')">
                <button
                  v-for="(site, i) in banqSites"
                  :key="site.label"
                  type="button"
                  :aria-pressed="activeBanq === i"
                  @click="activeBanq = i"
                >
                  <img :src="site.src" width="1200" height="648" alt="" aria-hidden="true">
                  <span class="meta">{{ site.label }}</span>
                </button>
              </div>
            </figure>
            <div>
              <h3><a href="https://www.banq.qc.ca" lang="fr">Bibliothèque et Archives nationales du Québec</a></h3>
              <p>{{ $t('home.banq1') }}</p>
              <p>{{ $t('home.banq2') }}</p>
              <dl class="facts">
                <div><dt class="meta">{{ $t('home.fRole') }}</dt><dd>{{ $t('home.banqRole') }}</dd></div>
                <div><dt class="meta">{{ $t('home.fSince') }}</dt><dd>{{ $t('home.banqSince') }}</dd></div>
                <div><dt class="meta">{{ $t('home.fStack') }}</dt><dd>{{ $t('home.banqStack') }}</dd></div>
                <div>
                  <dt class="meta">{{ $t('home.fSites') }}</dt>
                  <dd>
                    <a href="https://www.banq.qc.ca">www.banq.qc.ca</a>,
                    <a href="https://numerique.banq.qc.ca">numerique.banq.qc.ca</a>,
                    <a href="https://danstaclasse.banq.qc.ca">danstaclasse.banq.qc.ca</a>
                  </dd>
                </div>
              </dl>
            </div>
          </article>
          <div class="entries">
            <article class="entry">
              <figure class="plate"><img src="/images/projects/inspq.webp" width="1200" height="648" loading="lazy" :alt="$t('home.inspqAlt')"></figure>
              <div>
                <h3><a href="https://www.inspq.qc.ca">INSPQ</a></h3>
                <p>{{ $t('home.inspq') }}</p>
                <dl class="facts">
                  <div><dt class="meta">{{ $t('home.fWhen') }}</dt><dd>{{ $t('home.inspqWhen') }}</dd></div>
                  <div><dt class="meta">{{ $t('home.fRole') }}</dt><dd>{{ $t('home.inspqRole') }}</dd></div>
                  <div><dt class="meta">{{ $t('home.fStack') }}</dt><dd>{{ $t('home.inspqStack') }}</dd></div>
                </dl>
              </div>
            </article>
            <article class="entry">
              <figure class="plate plate-portrait"><img src="/images/projects/covidalert-portal.png" width="386" height="701" loading="lazy" :alt="$t('home.covidAlt')"></figure>
              <div>
                <h3><a href="https://github.com/cds-snc/covid-alert-portal">{{ $t('home.covidTitle') }}</a></h3>
                <p>{{ $t('home.covid') }}</p>
                <dl class="facts">
                  <div><dt class="meta">{{ $t('home.fWhen') }}</dt><dd>{{ $t('home.covidWhen') }}</dd></div>
                  <div><dt class="meta">{{ $t('home.fCode') }}</dt><dd>{{ $t('home.covidCode') }}</dd></div>
                  <div><dt class="meta">{{ $t('home.fStack') }}</dt><dd>Python, Django</dd></div>
                </dl>
              </div>
            </article>
          </div>
          <div class="log">
            <h3><a href="https://evolvingweb.com/projects">{{ $t('home.ewTitle') }}</a></h3>
            <p>{{ $t('home.ewIntro') }}</p>
            <ol>
              <li><span class="meta">{{ $t('home.ew1t') }}</span><div><a href="https://sollio.coop">{{ $t('home.ew1h') }}</a><p>{{ $t('home.ew1') }}</p></div></li>
              <li><span class="meta">2025</span><div><a href="https://www.princeedwardisland.ca">{{ $t('home.ew2h') }}</a><p>{{ $t('home.ew2') }}</p></div></li>
              <li><span class="meta">2025</span><div><a href="https://climatedata.ca">{{ $t('home.ew3h') }}</a><p>{{ $t('home.ew3') }} <a href="https://github.com/CanadianClimateDataPortal/climatedata-wp-theme/pulls?q=author%3APierrePaul">{{ $t('home.ew3Code') }}</a></p></div></li>
              <li><span class="meta">{{ $t('home.ew4t') }}</span><div><a href="https://www.bonjourquebec.com">Bonjour Québec</a><p>{{ $t('home.ew4') }}</p></div></li>
            </ol>
          </div>
        </div>
      </div>
    </section>

    <section id="open-source" class="section">
      <div class="wrap">
        <div class="section-head">
          <h2>{{ $t('home.ossTitle') }}</h2>
          <p>{{ $t('home.ossIntro') }}</p>
        </div>
        <div>
          <div class="modules">
            <article class="module">
              <h3><a href="https://www.drupal.org/project/canvas_component_scheduler">Canvas Component Scheduler</a></h3>
              <p class="meta">{{ $t('home.schedMeta') }}</p>
              <p>{{ $t('home.sched') }}</p>
              <CanvasDemo kind="schedule" />
            </article>
            <article class="module">
              <h3><a href="https://www.drupal.org/project/canvas_component_roles">Canvas Component Roles</a></h3>
              <p class="meta">{{ $t('home.rolesMeta') }}</p>
              <p>{{ $t('home.roles') }}</p>
              <CanvasDemo kind="roles" />
            </article>
          </div>

          <div class="log">
            <h3><a href="https://github.com/webrecorder/browsertrix">Browsertrix</a></h3>
            <p>{{ $t('home.btIntro') }}</p>
            <ol>
              <li v-for="pull in pulls" :key="pull.id">
                <span class="status" :class="{ merged: pull.merged }">{{ $t(pull.merged ? 'home.merged' : 'home.open') }}</span>
                <div><a :href="`https://github.com/webrecorder/browsertrix/pull/${pull.id}`">{{ $t(`home.${pull.key}`) }}</a><p>{{ $t(`home.${pull.key}d`) }}</p></div>
              </li>
            </ol>
            <p class="meta snapshot">{{ $t('home.snapshot') }}</p>
            <i18n-t class="also" keypath="home.also" tag="p" scope="global">
              <template #ddev><a href="https://github.com/ddev/ddev/pulls?q=author%3APierrePaul">DDEV</a></template>
              <template #coder><a href="https://github.com/ddev/coder-ddev/pulls?q=author%3APierrePaul">coder-ddev</a></template>
              <template #xhgui><a href="https://github.com/perftools/xhgui/pulls?q=author%3APierrePaul">XHGui</a></template>
              <template #dcg><a href="https://github.com/Chi-teck/drupal-code-generator/pulls?q=author%3APierrePaul">Drupal Code Generator</a></template>
            </i18n-t>
          </div>
        </div>
      </div>
    </section>

    <section id="writing" class="section">
      <div class="wrap">
        <div class="section-head">
          <h2>{{ $t('home.writingTitle') }}</h2>
          <p>{{ $t('home.writingIntro') }}</p>
        </div>
        <div>
          <PostList :posts="latest" />
          <NuxtLink class="more" :to="localePath('blog')">{{ $t('home.allPosts', { count: mine.length }) }}</NuxtLink>
        </div>
      </div>
    </section>

    <section id="path" class="section">
      <div class="wrap">
        <div class="section-head">
          <h2>{{ $t('home.pathTitle') }}</h2>
          <p>{{ $t('home.pathIntro') }}</p>
        </div>
        <div>
          <ol class="path">
            <li v-for="(job, i) in jobs" :key="i" :class="{ now: i === 0 }">
              <span class="meta">{{ $t(`home.p${i + 1}t`) }}</span>
              <div><h3>{{ job || $t(`home.p${i + 1}h`) }}</h3><p>{{ $t(`home.p${i + 1}`) }}</p></div>
            </li>
          </ol>
          <dl class="tools">
            <div><dt>PHP</dt><dd>{{ $t('home.t1') }}</dd></div>
            <div><dt>Python</dt><dd>{{ $t('home.t2') }}</dd></div>
            <div><dt>{{ $t('home.t3h') }}</dt><dd>{{ $t('home.t3') }}</dd></div>
          </dl>
        </div>
      </div>
    </section>

    <section id="contact" class="contact">
      <div class="wrap">
        <h2>{{ $t('home.contactTitle') }}</h2>
        <div>
          <div v-for="address in addresses" :key="address.host" class="address">
            <span class="meta">{{ $t(`home.${address.label}`) }}</span>
            <strong>{{ address.user }}[@]{{ address.host }}</strong>
            <div class="row">
              <button class="copy" type="button" @click="copy(address)">{{ $t('home.copy') }}</button>
              <a :href="address.key" target="_blank" rel="noopener">{{ $t(`home.${address.keyLabel}`) }}</a>
            </div>
          </div>
          <div class="social">
            <a href="https://www.linkedin.com/in/pierrepaull/">LinkedIn</a>
            <a rel="me" href="https://mastodon.social/@pierrepaul">Mastodon</a>
            <a href="https://github.com/PierrePaul">GitHub</a>
          </div>
          <p class="meta" role="status">{{ copyStatus }}</p>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
const { locale, t } = useI18n()
const localePath = useLocalePath()

usePageSeo({ description: t('seo.home') })
useHead({ title: t('seo.homeTitle'), titleTemplate: '%s' })
useSeoMeta({ ogTitle: t('seo.homeTitle') })

const { data: posts } = await usePosts()
const mine = computed(() => (posts.value ?? []).filter(post => post.language === locale.value))
// French posts are rare enough that the fourth one would be from 2015.
const latest = computed(() => mine.value.filter(post => !isOutdated(post.date.slice(0, 4))).slice(0, 4))

// BAnQ runs three Drupal sites; visitors can switch between their screenshots.
const banqSites = [
  { src: '/images/projects/banq.webp', label: 'banq.qc.ca', alt: 'banqAlt' },
  { src: '/images/projects/banq-numerique.webp', label: 'numerique', alt: 'banqNumAlt' },
  { src: '/images/projects/banq-danstaclasse.webp', label: 'dans ta classe', alt: 'banqClasseAlt' },
]
const activeBanq = ref(0)

// Titles and descriptions are in the locale files. Statuses match home.snapshot.
const pulls = [
  { id: 3784, key: 'pr1', merged: true },
  { id: 3851, key: 'pr2' },
  { id: 3835, key: 'pr3' },
  { id: 3785, key: 'pr4' },
]
// Company names. An empty one is translated.
const jobs = ['BAnQ', 'Evolving Web', 'BAnQ', 'FIXRS', '', 'StudioQi', '']
const addresses = [
  { user: 'info', host: 'pierre-paul.com', label: 'personal', key: '/pierrepaul.pgp', keyLabel: 'pgp1' },
  { user: 'pp.lefebvre', host: 'banq.qc.ca', label: 'pro', key: '/banq.pgp', keyLabel: 'pgp2' },
]

const copyStatus = ref('')
const copy = async ({ user, host }) => {
  const address = `${user}@${host}`
  try {
    await navigator.clipboard.writeText(address)
    copyStatus.value = t('home.copied', { address })
  } catch {
    copyStatus.value = t('home.copyFailed', { address })
  }
}

// Tells the header which section is on screen.
const section = useHomeSection()
let spy
onMounted(() => {
  spy = new IntersectionObserver(items => items.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) section.value = target.id
    else if (section.value === target.id) section.value = ''
  }), { rootMargin: '-35% 0px -64% 0px' })
  for (const id of ['work', 'open-source', 'writing', 'path', 'contact']) spy.observe(document.getElementById(id))
})
onBeforeUnmount(() => {
  spy?.disconnect()
  section.value = ''
})
</script>
