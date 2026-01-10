/**
 * Article frontmatter and metadata
 */
export interface ArticleFrontmatter {
  title: string
  description: string
  date: string
  category: string
  tags: string[]
  featuredImage?: string
  author?: string
  published: boolean
}

/**
 * Full article with content and computed fields
 */
export interface Article extends ArticleFrontmatter {
  slug: string
  content: string
  readingTime: string
}

/**
 * Article metadata without content (for listings)
 */
export type ArticleMeta = Omit<Article, 'content'>
