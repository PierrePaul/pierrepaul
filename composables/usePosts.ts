// Every published post, newest first, with only what lists need.
export const usePosts = () => useAsyncData('posts', async () => {
  const posts = await queryContent('blog')
    .where({ status: 'published' })
    .only(['title', 'slug', 'date', 'summary', 'description', 'language', 'topics'])
    .sort({ date: -1 })
    .find()
  return posts.map(post => ({
    title: post.title?.trim() ?? '',
    slug: post.slug as string,
    date: String(post.date).slice(0, 10),
    language: post.language as 'en' | 'fr',
    topics: (post.topics ?? []) as string[],
    teaser: postTeaser(post),
  }))
})
