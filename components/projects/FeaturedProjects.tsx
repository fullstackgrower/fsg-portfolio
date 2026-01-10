import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { getFeaturedProjects } from '@/lib/projects'
import { ProjectCard } from './ProjectCard'
import { StaggerChildren } from '@/components/animations'

export function FeaturedProjects() {
  const projects = getFeaturedProjects()

  if (projects.length === 0) {
    return null
  }

  return (
    <section className="py-16">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Projects
          </h2>
          <p className="mt-2 text-muted-foreground">
            Hands-on builds from garden to smart home
          </p>
        </div>
        <Link
          href="/projects"
          className="group hidden items-center gap-1 text-sm font-medium text-primary hover:underline sm:inline-flex"
        >
          View all projects
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={100}>
        {projects.slice(0, 3).map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </StaggerChildren>

      <Link
        href="/projects"
        className="group mt-8 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline sm:hidden"
      >
        View all projects
        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
      </Link>
    </section>
  )
}
