import { NextResponse } from 'next/server'

import { commitFiles, getArticleFile, getPinnedSlug } from '@/lib/github'
import { PINNED_ARTICLE_PATH, buildPinnedFile } from '@/lib/pinnedArticle'

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

// Protected by src/middleware.js (matches /api/studio/*).
/** Pins the article `slug`, replacing any other. A null `slug` unpins. */
export async function PUT(request) {
  const { slug } = await request.json().catch(() => ({}))

  if (slug !== null && (typeof slug !== 'string' || !SLUG_PATTERN.test(slug))) {
    return NextResponse.json({ error: 'Invalid article' }, { status: 400 })
  }

  try {
    if (slug && !(await getArticleFile(slug))) {
      return NextResponse.json({ error: 'Article not found' }, { status: 404 })
    }

    // Every commit rebuilds the site, so don't make one that changes nothing.
    if ((await getPinnedSlug()) !== slug) {
      await commitFiles([{ path: PINNED_ARTICLE_PATH, content: buildPinnedFile(slug) }], {
        message: slug ? `Pin article: ${slug}` : 'Unpin article',
      })
    }
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 409 })
  }

  return NextResponse.json({ ok: true })
}
