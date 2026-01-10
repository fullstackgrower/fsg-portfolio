import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'
import type { Article, ArticleFrontmatter, ArticleMeta } from '@/types'

const ARTICLES_DIR = path.join(process.cwd(), 'content/articles')

/**
 * Get all category directories
 */
function getCategoryDirs(): string[] {
  if (!fs.existsSync(ARTICLES_DIR)) {
    return []
  }
  return fs
    .readdirSync(ARTICLES_DIR, { withFileTypes: true })
    .filter((dirent) => dirent.isDirectory())
    .map((dirent) => dirent.name)
}

/**
 * Get all MDX files from a category directory
 */
function getArticleFiles(category: string): string[] {
  const categoryDir = path.join(ARTICLES_DIR, category)
  if (!fs.existsSync(categoryDir)) {
    return []
  }
  return fs
    .readdirSync(categoryDir)
    .filter((file) => file.endsWith('.mdx') || file.endsWith('.md'))
}

/**
 * Parse a single article file
 */
function parseArticle(filePath: string, slug: string): Article | null {
  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(fileContent)

    const frontmatter = data as ArticleFrontmatter

    // Skip unpublished articles in production
    if (process.env.NODE_ENV === 'production' && !frontmatter.published) {
      return null
    }

    const stats = readingTime(content)

    return {
      slug,
      title: frontmatter.title,
      description: frontmatter.description,
      date: frontmatter.date,
      category: frontmatter.category,
      tags: frontmatter.tags || [],
      featuredImage: frontmatter.featuredImage,
      author: frontmatter.author,
      published: frontmatter.published,
      content,
      readingTime: stats.text,
    }
  } catch (error) {
    console.error(`Error parsing article: ${filePath}`, error)
    return null
  }
}

/**
 * Get all articles, sorted by date descending
 */
export function getAllArticles(): Article[] {
  const articles: Article[] = []

  for (const category of getCategoryDirs()) {
    for (const file of getArticleFiles(category)) {
      const slug = file.replace(/\.mdx?$/, '')
      const filePath = path.join(ARTICLES_DIR, category, file)
      const article = parseArticle(filePath, slug)
      if (article) {
        articles.push(article)
      }
    }
  }

  return articles.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

/**
 * Get article metadata only (without content) for listings
 */
export function getAllArticleMeta(): ArticleMeta[] {
  return getAllArticles().map(({ content: _content, ...meta }) => meta)
}

/**
 * Get a single article by slug
 */
export function getArticleBySlug(slug: string): Article | null {
  for (const category of getCategoryDirs()) {
    for (const file of getArticleFiles(category)) {
      const fileSlug = file.replace(/\.mdx?$/, '')
      if (fileSlug === slug) {
        const filePath = path.join(ARTICLES_DIR, category, file)
        return parseArticle(filePath, slug)
      }
    }
  }
  return null
}

/**
 * Get articles by category
 */
export function getArticlesByCategory(category: string): Article[] {
  return getAllArticles().filter((article) => article.category === category)
}

/**
 * Get article metadata by category
 */
export function getArticleMetaByCategory(category: string): ArticleMeta[] {
  return getAllArticleMeta().filter((article) => article.category === category)
}

/**
 * Get all article slugs (for static generation)
 */
export function getArticleSlugs(): string[] {
  return getAllArticles().map((article) => article.slug)
}

/**
 * Get all unique tags across all articles
 */
export function getAllTags(): string[] {
  const tags = new Set<string>()
  for (const article of getAllArticles()) {
    for (const tag of article.tags) {
      tags.add(tag)
    }
  }
  return Array.from(tags).sort()
}

/**
 * Get articles by tag
 */
export function getArticlesByTag(tag: string): Article[] {
  return getAllArticles().filter((article) => article.tags.includes(tag))
}
