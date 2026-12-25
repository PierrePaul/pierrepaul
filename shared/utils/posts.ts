export const siteUrl = 'https://pierre-paul.com'

type Post = { slug?: string, language?: string, summary?: string, description?: string }

// French posts live under /fr, English ones at the root.
export const postPath = (post: Post) =>
  `${post.language === 'fr' ? '/fr' : ''}/blog/${encodeURIComponent(post.slug ?? '')}`

// Posts up to 2016 carry a "may be outdated" note.
export const isOutdated = (year: number | string) => Number(year) <= 2016

export const postTopics = ['drupal', 'servers', 'python', 'javascript', 'community', 'games', 'life']

// Old posts have no summary, or one with HTML or Markdown in it. The description is the first paragraph.
export function postSummary(post: Post, max = 300) {
  const text = (post.summary || post.description || '').replace(/<[^>]+>|[*`]/g, '').replace(/\s+/g, ' ').trim()
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, '')}…` : text
}

// Shorter version for lists: whole sentences when they fit.
export function postTeaser(post: Post, max = 180) {
  const text = postSummary(post)
  if (text.length <= max) return text
  const end = text.slice(0, max).search(/[.!?](?=\s[^.!?]*$)/)
  return end > 40 ? text.slice(0, end + 1) : postSummary(post, max)
}

// At 200 words a minute, code included.
export function readingMinutes(body: unknown) {
  const text = (node: any): string => node?.value ?? (node?.children ?? []).map(text).join(' ')
  return Math.max(1, Math.round(text(body).split(/\s+/).filter(Boolean).length / 200))
}
