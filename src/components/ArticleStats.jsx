'use client'

import { createContext, useContext } from 'react'
import clsx from 'clsx'
import useSWR from 'swr'

import { fetchJson } from '@/lib/fetchJson'
import { formatCount, formatExact, pluralize } from '@/lib/formatCount'

const SWR_OPTIONS = {
  revalidateOnFocus: false,
  revalidateOnReconnect: false,
  shouldRetryOnError: false,
}

const StatsContext = createContext(null)

/** Loads counts for every article in a list with a single request. */
export function ArticleStatsProvider({ slugs, children }) {
  let key = slugs.length ? `/api/stats?slugs=${slugs.map(encodeURIComponent).join(',')}` : null
  let { data, error } = useSWR(key, fetchJson, SWR_OPTIONS)

  return (
    <StatsContext.Provider value={{ data, error }}>{children}</StatsContext.Provider>
  )
}

function Stat({ count, noun }) {
  let loading = count === undefined
  let label = loading ? `Loading ${noun}s` : `${formatExact(count)} ${pluralize(count, noun)}`

  return (
    <span className="whitespace-nowrap" title={loading ? undefined : label}>
      <span aria-hidden="true" className="tabular-nums">
        {loading ? '—' : formatCount(count)} {pluralize(count, noun)}
      </span>
      <span className="sr-only">{label}</span>
    </span>
  )
}

/**
 * "1.2K views · 14 comments". Pass `stats` directly, or `slug` to read it from the
 * surrounding ArticleStatsProvider. Renders nothing if the counts failed to load.
 * `showComments` is known up front (article metadata), so the placeholder
 * never appears and then disappears for articles with comments turned off.
 */
export function ArticleStats({ slug, stats, showComments = true, className }) {
  let list = useContext(StatsContext)
  if (stats === undefined && list) {
    if (list.error) return null
    stats = list.data?.[slug]
  }
  if (stats === null) return null

  return (
    // Font size and color are inherited so the stats match the date beside them.
    <span className={clsx('inline-flex flex-wrap gap-x-2', className)}>
      <Stat count={stats?.views} noun="view" />
      {showComments && stats?.comments !== null && (
        <>
          <span aria-hidden="true">·</span>
          <Stat count={stats?.comments} noun="comment" />
        </>
      )}
    </span>
  )
}

/**
 * Records this visit and returns the article's counts. The long dedupe window
 * means client-side navigation back to the article doesn't POST again (the
 * server only counts one view per visitor per day either way).
 */
export function useArticlePageStats(slug) {
  let { data, error } = useSWR(
    slug ? `article-stats:${slug}` : null,
    () => fetchJson(`/api/views/${encodeURIComponent(slug)}`, { method: 'POST' }),
    { ...SWR_OPTIONS, revalidateIfStale: false, dedupingInterval: 60 * 60 * 1000 },
  )
  return error ? null : data
}
