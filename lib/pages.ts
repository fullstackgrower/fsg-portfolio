import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

const PAGES_DIR = path.join(process.cwd(), 'content/pages')

export interface PageContent {
  title: string
  description?: string
  content: string
}

/**
 * Get a static page by slug (e.g., 'about')
 */
export function getPageBySlug(slug: string): PageContent | null {
  const extensions = ['.mdx', '.md']

  for (const ext of extensions) {
    const filePath = path.join(PAGES_DIR, `${slug}${ext}`)

    if (fs.existsSync(filePath)) {
      try {
        const fileContent = fs.readFileSync(filePath, 'utf-8')
        const { data, content } = matter(fileContent)

        return {
          title: data.title || slug,
          description: data.description,
          content,
        }
      } catch (error) {
        console.error(`Error reading page: ${filePath}`, error)
        return null
      }
    }
  }

  return null
}
