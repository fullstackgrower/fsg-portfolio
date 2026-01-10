/**
 * Project frontmatter and metadata
 */
export interface ProjectFrontmatter {
  title: string
  description: string
  category: string
  featuredImage: string
  technologies: string[]
  featured: boolean
  status: 'completed' | 'in-progress' | 'planned'
  date: string
  github?: string
  demo?: string
}

/**
 * Full project with content
 */
export interface Project extends ProjectFrontmatter {
  slug: string
  content: string
}

/**
 * Project metadata without content (for listings)
 */
export type ProjectMeta = Omit<Project, 'content'>
