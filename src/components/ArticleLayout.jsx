'use client'

import { useContext, useState } from 'react'
import { usePathname, useRouter } from 'next/navigation'

import { AppContext } from '@/app/providers'
import { ArticleStats, useArticlePageStats } from '@/components/ArticleStats'
import { Comments } from '@/components/comments/Comments'
import { Container } from '@/components/Container'
import { JsonLd } from '@/components/JsonLd'
import { Prose } from '@/components/Prose'
import { ShareArticle, ShareButton } from '@/components/ShareArticle'
import { formatDate } from '@/lib/formatDate'
import { articleJsonLd } from '@/lib/jsonLd'

export function ArticleLayout({ article, children }) {
  let router = useRouter()
  let { previousPathname } = useContext(AppContext)
  // Articles live at /articles/<slug>, so the slug comes from the URL and the
  // MDX files don't need to pass it in.
  let slug = usePathname()?.split('/').filter(Boolean).pop()
  let commentMode = article.comments ?? 'open'
  let pageStats = useArticlePageStats(slug)
  // Once the comments list has loaded, its count is the most current one.
  let [commentCount, setCommentCount] = useState(null)
  let stats =
    pageStats && commentCount !== null && pageStats.comments !== null
      ? { ...pageStats, comments: commentCount }
      : pageStats

  return (
    <Container className="pb-20 pt-14 sm:pt-[4.5rem]">
      {slug && <JsonLd data={articleJsonLd(article, slug)} />}
      <div className="mx-auto max-w-2xl">
        {previousPathname && (
          <button
            type="button"
            onClick={() => router.back()}
            className="label mb-8 block transition-colors hover:text-accent"
          >
            <span aria-hidden="true">←</span> Back
          </button>
        )}
        <article>
          <header className="flex flex-col">
            <h1 className="title mt-4">{article.title}</h1>
            <div className="label order-first flex flex-wrap items-center gap-x-2 gap-y-1">
              <time dateTime={article.date}>{formatDate(article.date)}</time>
              {stats !== null && (
                <>
                  <span aria-hidden="true">·</span>
                  <ArticleStats
                    stats={stats}
                    showComments={commentMode !== 'off'}
                  />
                </>
              )}
              {slug && (
                <ShareButton
                  slug={slug}
                  title={article.title}
                  className="ml-auto hidden sm:block"
                />
              )}
            </div>
          </header>
          <Prose className="prose-article mt-8" data-mdx-content>
            {children}
          </Prose>
        </article>
        {slug && <ShareArticle slug={slug} title={article.title} />}
        {commentMode !== 'off' && slug && (
          <Comments
            slug={slug}
            mode={commentMode}
            onCountChange={setCommentCount}
          />
        )}
      </div>
    </Container>
  )
}
