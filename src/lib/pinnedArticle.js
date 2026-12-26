/**
 * The one article shown in its own band on the homepage, stored as
 * `{ "slug": "..." }`, or `{ "slug": null }` when nothing is pinned. Keeping it
 * apart from the articles means pinning never rewrites an article file.
 */
export const PINNED_ARTICLE_PATH = 'src/content/pinned-article.json'

/** The slug in the file's text, or null if it holds no usable one. */
export function parsePinnedFile(source) {
  try {
    let slug = JSON.parse(source)?.slug
    return typeof slug === 'string' && slug ? slug : null
  } catch {
    return null
  }
}

export function buildPinnedFile(slug) {
  return `${JSON.stringify({ slug }, null, 2)}\n`
}

/**
 * Picks the homepage's articles. The pinned one is left out of `latest`, so it
 * never shows twice, and a slug that matches no article counts as unpinned.
 */
export function selectHomeArticles(articles, pinnedSlug, count) {
  let pinned = articles.find((article) => article.slug === pinnedSlug) ?? null

  return {
    pinned,
    latest: articles.filter((article) => article !== pinned).slice(0, count),
  }
}
