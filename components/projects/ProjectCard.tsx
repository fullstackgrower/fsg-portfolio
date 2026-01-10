import Link from 'next/link'
import { ExternalLink, Github } from 'lucide-react'
import type { ProjectMeta } from '@/types'
import { getCategory } from '@/lib/config'
import { cn } from '@/lib/utils'

interface ProjectCardProps {
  project: ProjectMeta
}

const statusColors = {
  completed: 'bg-green-600 text-white',
  'in-progress': 'bg-yellow-500 text-yellow-950',
  planned: 'bg-blue-600 text-white',
}

const statusLabels = {
  completed: 'Completed',
  'in-progress': 'In Progress',
  planned: 'Planned',
}

export function ProjectCard({ project }: ProjectCardProps) {
  const category = getCategory(project.category)

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1">
      {/* Featured image */}
      <div className="relative overflow-hidden bg-muted">
        {project.featuredImage ? (
          <img
            src={project.featuredImage}
            alt={project.title}
            className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex aspect-video items-center justify-center text-muted-foreground">
            <span className="text-4xl opacity-30">🔧</span>
          </div>
        )}
        {/* Status badge overlay */}
        <div className="absolute top-3 right-3">
          <span
            className={cn(
              'rounded-full px-2.5 py-1 text-xs font-semibold shadow-md',
              statusColors[project.status]
            )}
          >
            {statusLabels[project.status]}
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        {/* Category */}
        {category && (
          <span className="mb-2 inline-flex w-fit rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary transition-colors group-hover:bg-primary/20">
            {category.label}
          </span>
        )}

        {/* Title */}
        <h3 className="mb-2 text-lg font-semibold text-card-foreground transition-colors group-hover:text-primary">
          <Link href={`/projects/${project.slug}`} className="hover:underline">
            {project.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="mb-4 flex-1 text-sm text-muted-foreground line-clamp-2">
          {project.description}
        </p>

        {/* Technologies - fixed height for consistent cards */}
        <div className="mb-4 flex h-14 flex-wrap content-start gap-1.5 overflow-hidden">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-primary/10 hover:text-primary"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="rounded bg-muted px-2 py-0.5 text-xs font-medium text-muted-foreground">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Links */}
        <div className="flex items-center gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-4 w-4 transition-transform hover:scale-110" />
              Code
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              <ExternalLink className="h-4 w-4 transition-transform hover:scale-110" />
              Demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
