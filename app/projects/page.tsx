import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/config'
import { getAllProjectMeta } from '@/lib/projects'
import { Container } from '@/components/layout'
import { ProjectsPageContent } from '@/components/projects'

export const metadata: Metadata = generatePageMetadata({
  title: 'Projects',
  description: 'Hands-on builds from garden automation to smart home systems.',
  path: '/projects',
})

export default function ProjectsPage() {
  const projects = getAllProjectMeta()

  return (
    <div className="bg-background py-16">
      <Container>
        <div className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Projects
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Hands-on builds from garden automation to smart home systems.
          </p>
        </div>

        <ProjectsPageContent projects={projects} />
      </Container>
    </div>
  )
}
