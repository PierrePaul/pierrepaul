export default defineEventHandler(async (event) => {
  const posts = await publishedPosts(event)
  const urls = [
    ...['/', '/fr', '/blog', '/fr/blog'].map(path => `<url><loc>${siteUrl}${path}</loc></url>`),
    ...posts.map(post => `<url><loc>${escapeXml(siteUrl + postPath(post))}</loc></url>`),
  ]

  setHeader(event, 'content-type', 'application/xml; charset=utf-8')
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.join('\n')}
</urlset>`
})
