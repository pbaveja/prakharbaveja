import { describe, expect, it } from 'vitest'

import { buildPinnedFile, parsePinnedFile, selectHomeArticles } from './pinnedArticle'

describe('pinned article file', () => {
  it.each(['some-slug', null])('reads back what it wrote (%s)', (slug) => {
    expect(parsePinnedFile(buildPinnedFile(slug))).toBe(slug)
  })

  it.each(['', 'not json', 'null', '{}', '{"slug": 4}', '{"slug": ""}'])(
    'treats %j as nothing pinned',
    (source) => {
      expect(parsePinnedFile(source)).toBeNull()
    },
  )
})

describe('selectHomeArticles', () => {
  const articles = ['a', 'b', 'c', 'd'].map((slug) => ({ slug }))
  const slugs = (list) => list.map((article) => article.slug)

  it('moves the pinned article out of the latest list and fills its place', () => {
    const { pinned, latest } = selectHomeArticles(articles, 'b', 3)
    expect(pinned.slug).toBe('b')
    expect(slugs(latest)).toEqual(['a', 'c', 'd'])
  })

  it('pins an article too old for the latest list', () => {
    const { pinned, latest } = selectHomeArticles(articles, 'd', 2)
    expect(pinned.slug).toBe('d')
    expect(slugs(latest)).toEqual(['a', 'b'])
  })

  it.each([null, 'deleted-article'])('shows no pin for %s', (slug) => {
    const { pinned, latest } = selectHomeArticles(articles, slug, 3)
    expect(pinned).toBeNull()
    expect(slugs(latest)).toEqual(['a', 'b', 'c'])
  })
})
