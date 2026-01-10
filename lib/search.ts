import Fuse from 'fuse.js'
import { getAllArticleMeta } from './articles'
import { getAllProjectMeta } from './projects'

export interface SearchResult {
  type: 'article' | 'project'
  slug: string
  title: string
  description: string
  category: string
  url: string
}

/**
 * Get all searchable content
 */
export function getSearchIndex(): SearchResult[] {
  const articles = getAllArticleMeta()
  const projects = getAllProjectMeta()

  const articleResults: SearchResult[] = articles.map((article) => ({
    type: 'article' as const,
    slug: article.slug,
    title: article.title,
    description: article.description,
    category: article.category,
    url: `/articles/${article.slug}`,
  }))

  const projectResults: SearchResult[] = projects.map((project) => ({
    type: 'project' as const,
    slug: project.slug,
    title: project.title,
    description: project.description,
    category: project.category,
    url: `/projects/${project.slug}`,
  }))

  return [...articleResults, ...projectResults]
}

/**
 * Create Fuse.js instance for searching
 */
export function createSearcher(items: SearchResult[]) {
  return new Fuse(items, {
    keys: [
      { name: 'title', weight: 2 },
      { name: 'description', weight: 1 },
      { name: 'category', weight: 0.5 },
    ],
    threshold: 0.3,
    includeScore: true,
    minMatchCharLength: 2,
  })
}

/**
 * Perform search and return results
 */
export function search(query: string, items: SearchResult[]): SearchResult[] {
  if (!query.trim()) {
    return []
  }

  const fuse = createSearcher(items)
  const results = fuse.search(query)

  return results.map((result) => result.item)
}
