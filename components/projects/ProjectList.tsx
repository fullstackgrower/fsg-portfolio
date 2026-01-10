import type { ProjectMeta } from '@/types'
import { ProjectCard } from './ProjectCard'
import { StaggerChildren } from '@/components/animations'

interface ProjectListProps {
  projects: ProjectMeta[]
}

export function ProjectList({ projects }: ProjectListProps) {
  if (projects.length === 0) {
    return (
      <div className="rounded-lg border border-border bg-card p-12 text-center">
        <p className="text-muted-foreground">No projects found.</p>
      </div>
    )
  }

  return (
    <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={75}>
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
    </StaggerChildren>
  )
}
