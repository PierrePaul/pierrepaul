export const siteUrl = 'https://pierre-paul.com'

type Post = { slug?: string, language?: string, summary?: string, description?: string }

// French posts live under /fr, English ones at the root.
export const postPath = (post: Post) =>
  `${post.language === 'fr' ? '/fr' : ''}/blog/${encodeURIComponent(post.slug ?? '')}`

// Old posts have no summary, or one with HTML in it. The description is the first paragraph.
export function postSummary(post: Post, max = 300) {
  const text = (post.summary || post.description || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  return text.length > max ? `${text.slice(0, max).replace(/\s+\S*$/, '')}…` : text
}
