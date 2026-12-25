import type { H3Event } from 'h3'
import { serverQueryContent } from '#content/server'

export const escapeXml = (text: string) =>
  text.replace(/[&<>"']/g, char => `&#${char.charCodeAt(0)};`)

export const publishedPosts = (event: H3Event, where = {}) =>
  serverQueryContent(event, 'blog')
    .where({ status: 'published', ...where })
    .only(['title', 'slug', 'date', 'summary', 'description', 'language'])
    .sort({ date: -1 })
    .find()

export async function rssFeed(event: H3Event, language: 'en' | 'fr') {
  const posts = await publishedPosts(event, { language })
  const home = `${siteUrl}${language === 'fr' ? '/fr' : ''}`
  const items = posts.map((post) => {
    const link = escapeXml(siteUrl + postPath(post))
    return `<item><title>${escapeXml(post.title ?? '')}</title><link>${link}</link><guid>${link}</guid><pubDate>${new Date(post.date).toUTCString()}</pubDate><description>${escapeXml(postSummary(post))}</description></item>`
  })

  setHeader(event, 'content-type', 'application/rss+xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>
<title>Pierre-Paul Lefebvre</title><link>${home}/blog</link><atom:link href="${home}/rss.xml" rel="self" type="application/rss+xml"/>
<description>${language === 'fr' ? 'Blogue de Pierre-Paul Lefebvre' : 'Blog of Pierre-Paul Lefebvre'}</description><language>${language}-CA</language>
${items.join('\n')}
</channel></rss>`
}
