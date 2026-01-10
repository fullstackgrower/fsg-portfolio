import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import type { Project, ProjectFrontmatter, ProjectMeta } from '@/types'

const PROJECTS_DIR = path.join(process.cwd(), 'content/projects')

/**
 * Get all MDX files from projects directory
 */
function getProjectFiles(): string[] {
  if (!fs.existsSync(PROJECTS_DIR)) {
    return []
  }
  return fs
    .readdirSync(PROJECTS_DIR)
    .filter((file) => file.endsWith('.mdx') || file.endsWith('.md'))
}

/**
 * Parse a single project file
 */
function parseProject(filePath: string, slug: string): Project | null {
  try {
    const fileContent = fs.readFileSync(filePath, 'utf-8')
    const { data, content } = matter(fileContent)

    const frontmatter = data as ProjectFrontmatter

    return {
      slug,
      title: frontmatter.title,
      description: frontmatter.description,
      category: frontmatter.category,
      featuredImage: frontmatter.featuredImage,
      technologies: frontmatter.technologies || [],
      featured: frontmatter.featured || false,
      status: frontmatter.status || 'completed',
      date: frontmatter.date,
      github: frontmatter.github,
      demo: frontmatter.demo,
      content,
    }
  } catch (error) {
    console.error(`Error parsing project: ${filePath}`, error)
    return null
  }
}

/**
 * Get all projects, sorted by date descending
 */
export function getAllProjects(): Project[] {
  const projects: Project[] = []

  for (const file of getProjectFiles()) {
    const slug = file.replace(/\.mdx?$/, '')
    const filePath = path.join(PROJECTS_DIR, file)
    const project = parseProject(filePath, slug)
    if (project) {
      projects.push(project)
    }
  }

  return projects.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

/**
 * Get project metadata only (without content)
 */
export function getAllProjectMeta(): ProjectMeta[] {
  return getAllProjects().map(({ content: _content, ...meta }) => meta)
}

/**
 * Get featured projects
 */
export function getFeaturedProjects(): ProjectMeta[] {
  return getAllProjectMeta().filter((project) => project.featured)
}

/**
 * Get a single project by slug
 */
export function getProjectBySlug(slug: string): Project | null {
  for (const file of getProjectFiles()) {
    const fileSlug = file.replace(/\.mdx?$/, '')
    if (fileSlug === slug) {
      const filePath = path.join(PROJECTS_DIR, file)
      return parseProject(filePath, slug)
    }
  }
  return null
}

/**
 * Get all project slugs (for static generation)
 */
export function getProjectSlugs(): string[] {
  return getAllProjects().map((project) => project.slug)
}

/**
 * Get projects by category
 */
export function getProjectsByCategory(category: string): ProjectMeta[] {
  return getAllProjectMeta().filter((project) => project.category === category)
}
