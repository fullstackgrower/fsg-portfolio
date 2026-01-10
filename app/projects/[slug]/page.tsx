import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getProjectBySlug, getProjectSlugs } from '@/lib/projects'
import { generatePageMetadata } from '@/lib/config'
import { getProjectSchema, getBreadcrumbSchema } from '@/lib/jsonld'
import { Container } from '@/components/layout'
import { ProjectHeader } from '@/components/projects'
import { JsonLd } from '@/components/seo'
import { mdxComponents } from '@/components/mdx/MDXComponents'

interface ProjectPageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getProjectSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return generatePageMetadata({
      title: 'Project Not Found',
      path: `/projects/${slug}`,
    })
  }

  return generatePageMetadata({
    title: project.title,
    description: project.description,
    path: `/projects/${slug}`,
    image: project.featuredImage,
    type: 'project',
  })
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Projects', url: '/projects' },
    { name: project.title, url: `/projects/${project.slug}` },
  ]

  return (
    <div className="bg-background py-16">
      <JsonLd data={getProjectSchema(project)} />
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <Container className="max-w-3xl">
        <ProjectHeader project={project} />

        <article className="prose prose-neutral dark:prose-invert max-w-none prose-headings:text-foreground prose-p:text-foreground prose-a:text-primary prose-strong:text-foreground prose-code:text-foreground prose-pre:bg-muted prose-li:text-foreground">
          <MDXRemote
            source={project.content}
            components={mdxComponents}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </article>
      </Container>
    </div>
  )
}
