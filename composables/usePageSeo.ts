type PageSeo = {
  title?: string
  description?: string
  image?: string
  // Set by posts, which exist in one language only.
  path?: string
  lang?: string
  published?: string
}

export function usePageSeo(page: PageSeo) {
  const { locale } = useI18n()
  const switchLocalePath = useSwitchLocalePath()
  const lang = page.lang ?? locale.value
  // Without the query, so a filtered archive keeps the same canonical.
  const url = (path: string) => new URL(path.split('?')[0]!, siteUrl).href
  const canonical = url(page.path ?? switchLocalePath(locale.value))
  const title = page.title ?? 'Pierre-Paul Lefebvre'

  useHead({
    title: page.title,
    htmlAttrs: { lang: `${lang}-CA` },
    link: [
      { rel: 'canonical', href: canonical },
      { rel: 'alternate', type: 'application/rss+xml', title: 'Pierre-Paul Lefebvre', href: lang === 'fr' ? '/fr/rss.xml' : '/rss.xml' },
      ...(page.path ? [] : (['en', 'fr'] as const).map(code => ({ rel: 'alternate' as const, hreflang: `${code}-CA`, href: url(switchLocalePath(code)) }))),
    ],
  })
  useSeoMeta({
    description: page.description,
    ogTitle: title,
    ogDescription: page.description,
    ogUrl: canonical,
    ogType: page.path ? 'article' : 'website',
    ogSiteName: 'Pierre-Paul Lefebvre',
    ogLocale: `${lang}_CA`,
    ogImage: url(page.image || '/logo.png'),
    twitterCard: page.image ? 'summary_large_image' : 'summary',
    articlePublishedTime: page.published,
  })
}
