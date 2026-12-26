import Link from 'next/link'

import { ArticleStats, ArticleStatsProvider } from '@/components/ArticleStats'
import { SimpleLayout } from '@/components/SimpleLayout'
import { getAllArticles } from '@/lib/articles'
import { formatDate } from '@/lib/formatDate'

function Article({ article }) {
  return (
    <article className="border-b border-rule">
      <Link
        href={`/articles/${article.slug}`}
        className="group flex flex-col gap-3 px-5 py-7 sm:flex-row sm:gap-6 sm:px-8"
      >
        <div className="order-2 flex flex-none flex-wrap gap-x-2 text-2xs text-muted sm:order-1 sm:w-44 sm:flex-col sm:pt-1.5">
          <time dateTime={article.date} className="whitespace-nowrap">
            {formatDate(article.date)}
          </time>
          <span aria-hidden="true" className="sm:hidden">
            ·
          </span>
          <ArticleStats
            slug={article.slug}
            showComments={article.comments !== 'off'}
          />
        </div>
        <div className="order-1 min-w-0 flex-auto sm:order-2">
          <h2 className="font-serif text-[1.375rem] leading-snug tracking-[-0.01em] text-heading">
            <span className="title-link">{article.title}</span>
          </h2>
          <p className="mt-1.5 line-clamp-3 max-w-2xl text-pretty font-serif text-[0.9375rem] leading-6 text-muted sm:line-clamp-none">
            {article.description}
          </p>
        </div>
      </Link>
    </article>
  )
}

export const metadata = {
  title: 'Articles',
  description:
    'All of my thoughts on programming, product and everything tech, collected in chronological order.',
}

export default async function ArticlesIndex() {
  let articles = await getAllArticles()

  return (
    <SimpleLayout
      title="Writing on software, programming, tech, and product."
      intro="All of my thoughts on programming, product and everything tech, collected in chronological order."
      flush
    >
      <ArticleStatsProvider slugs={articles.map((article) => article.slug)}>
        {/* The last row's rule sits on top of the footer's. */}
        <div className="-mb-px">
          {articles.map((article) => (
            <Article key={article.slug} article={article} />
          ))}
        </div>
      </ArticleStatsProvider>
    </SimpleLayout>
  )
}
