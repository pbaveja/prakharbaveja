'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'

import { Button } from '@/components/Button'
import { PinnedLabel } from '@/components/PinnedLabel'
import { fetchJson } from '@/lib/fetchJson'
import { formatDate } from '@/lib/formatDate'

export function ArticleList({ articles, pinnedSlug: initialPinnedSlug }) {
  let router = useRouter()
  let [pinnedSlug, setPinnedSlug] = useState(initialPinnedSlug)
  let [saving, setSaving] = useState(false)
  let [saved, setSaved] = useState(false)
  let [error, setError] = useState(null)
  let errorRef = useRef(null)

  // The Pin button pressed may be far down the list, out of the error's sight.
  useEffect(() => {
    if (error) errorRef.current?.scrollIntoView({ block: 'center' })
  }, [error])

  let pinned = articles.find((article) => article.slug === pinnedSlug)

  async function pin(slug) {
    setSaving(true)
    setSaved(false)
    setError(null)
    try {
      await fetchJson('/api/studio/pin', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug }),
      })
      setPinnedSlug(slug)
      setSaved(true)
      router.refresh()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  let status = pinned
    ? 'Showing on the homepage.'
    : 'Nothing pinned. Pin an article below to show it on the homepage.'
  if (saved) {
    status = `${pinned ? 'Saved' : 'Unpinned'}. The homepage updates once the site has rebuilt.`
  }
  if (saving) status = 'Saving…'

  return (
    <>
      <section
        aria-label="Pinned article"
        className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-rule py-3.5"
      >
        <PinnedLabel className="w-full sm:w-auto" />
        <div className="min-w-0 flex-1">
          {pinned && (
            <p className="font-serif text-lg leading-snug text-heading">
              {pinned.title}
            </p>
          )}
          <p role="status" className="text-2xs text-muted">
            {status}
          </p>
        </div>
        {pinned && (
          <Button
            type="button"
            variant="secondary"
            disabled={saving}
            onClick={() => pin(null)}
          >
            Unpin
          </Button>
        )}
      </section>

      {error && (
        <p
          ref={errorRef}
          role="alert"
          className="mt-4 whitespace-pre-wrap border border-red-600 bg-red-50 p-3 text-sm font-medium text-red-700 dark:border-red-400 dark:bg-red-950 dark:text-red-300"
        >
          {error}
        </p>
      )}

      <ul className="mt-8 flex flex-col gap-4">
        {articles.length === 0 && (
          <p className="text-sm text-muted">
            No articles found.
          </p>
        )}
        {articles.map((article) => (
          <li
            key={article.slug}
            className="flex items-start gap-6 border border-rule p-4"
          >
            <div className="min-w-0 flex-1">
              <Link
                href={`/studio/${article.slug}`}
                className="font-serif text-xl leading-snug text-heading transition-colors hover:text-accent"
              >
                {article.title}
              </Link>
              <p className="mt-1 text-sm text-muted">
                {article.date ? formatDate(article.date) : 'Unknown date'} —{' '}
                {article.description}
              </p>
            </div>
            {article === pinned ? (
              <PinnedLabel className="flex-none py-2" />
            ) : (
              <Button
                type="button"
                variant="secondary"
                className="flex-none"
                aria-label={`Pin ${article.title}`}
                disabled={saving}
                onClick={() => pin(article.slug)}
              >
                Pin
              </Button>
            )}
          </li>
        ))}
      </ul>
    </>
  )
}
