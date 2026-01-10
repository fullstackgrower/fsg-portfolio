import Link from 'next/link'
import { ArrowLeft, Calendar, ExternalLink, Github } from 'lucide-react'
import type { Project } from '@/types'
import { absoluteUrl, getCategory } from '@/lib/config'
import { cn } from '@/lib/utils'
import { ShareButtons } from '@/components/seo'

interface ProjectHeaderProps {
  project: Project
}

const statusColors = {
  completed: 'bg-green-500/10 text-green-600 dark:text-green-400',
  'in-progress': 'bg-yellow-500/10 text-yellow-600 dark:text-yellow-400',
  planned: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
}

const statusLabels = {
  completed: 'Completed',
  'in-progress': 'In Progress',
  planned: 'Planned',
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
  const category = getCategory(project.category)
  const formattedDate = new Date(project.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="mb-8 border-b border-border pb-8">
      {/* Back link */}
      <Link
        href="/projects"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to projects
      </Link>

      {/* Featured image */}
      {project.featuredImage && (
        <div className="mb-6 aspect-video w-full overflow-hidden rounded-lg bg-muted">
          <div
            className="h-full w-full bg-cover bg-center"
            style={{ backgroundImage: `url(${project.featuredImage})` }}
          />
        </div>
      )}

      {/* Category and Status badges */}
      <div className="mb-4 flex flex-wrap items-center gap-2">
        {category && (
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            {category.label}
          </span>
        )}
        <span
          className={cn(
            'inline-flex rounded-full px-3 py-1 text-sm font-medium',
            statusColors[project.status]
          )}
        >
          {statusLabels[project.status]}
        </span>
      </div>

      {/* Title */}
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {project.title}
      </h1>

      {/* Description */}
      <p className="mb-6 text-lg text-muted-foreground">{project.description}</p>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4" />
          {formattedDate}
        </span>
        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground"
          >
            <Github className="h-4 w-4" />
            View Code
          </a>
        )}
        {project.demo && (
          <a
            href={project.demo}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 hover:text-foreground"
          >
            <ExternalLink className="h-4 w-4" />
            Live Demo
          </a>
        )}
      </div>

      {/* Technologies */}
      {project.technologies.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-muted px-3 py-1 text-sm font-medium text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {/* Share buttons */}
      <ShareButtons
        url={absoluteUrl(`/projects/${project.slug}`)}
        title={project.title}
        description={project.description}
        className="mt-6"
      />
    </header>
  )
}
