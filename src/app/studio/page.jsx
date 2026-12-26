import { Button } from '@/components/Button'
import { ArticleList } from '@/components/studio/ArticleList'
import { LogoutButton } from '@/components/studio/LogoutButton'
import { parseArticleFile } from '@/lib/articleFile'
import { getArticleFile, getPinnedSlug, listArticleSlugs } from '@/lib/github'

// Always read the live repo state from GitHub, never a cached/prerendered
// build — otherwise this list could go stale right after a publish.
export const dynamic = 'force-dynamic'

async function getArticles() {
  let slugs = await listArticleSlugs()

  let articles = await Promise.all(
    slugs.map(async (slug) => {
      let file = await getArticleFile(slug)
      if (!file) return null

      try {
        let { title, date, description } = parseArticleFile(file.content)
        return { slug, title, date, description }
      } catch {
        return { slug, title: slug, date: null, description: 'Could not parse metadata' }
      }
    }),
  )

  return articles
    .filter(Boolean)
    .sort((a, z) => new Date(z.date ?? 0) - new Date(a.date ?? 0))
}

export default async function StudioDashboard() {
  let [articles, pinnedSlug] = await Promise.all([getArticles(), getPinnedSlug()])

  return (
    <div className="mx-auto max-w-3xl px-4 py-16">
      <div className="flex items-center justify-between gap-4">
        <h1 className="title">
          Studio
        </h1>
        <div className="flex gap-3">
          <Button href="/studio/comments" variant="secondary">
            Comments
          </Button>
          <Button href="/studio/new">New article</Button>
          <LogoutButton />
        </div>
      </div>

      <ArticleList articles={articles} pinnedSlug={pinnedSlug} />
    </div>
  )
}
