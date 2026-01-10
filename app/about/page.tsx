import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { generatePageMetadata, siteConfig } from '@/lib/config'
import { getPageBySlug } from '@/lib/pages'
import { Container } from '@/components/layout'
import { FadeIn } from '@/components/animations'
import { mdxComponents, Categories, SocialLinks, CallToAction } from '@/components/mdx'

export const metadata: Metadata = generatePageMetadata({
  title: 'About',
  description: `Learn more about ${siteConfig.author.name} and ${siteConfig.name}.`,
  path: '/about',
})

// Combine base MDX components with About-specific components
const aboutComponents = {
  ...mdxComponents,
  Categories,
  SocialLinks,
  CallToAction,
}

export default function AboutPage() {
  const page = getPageBySlug('about')

  if (!page) {
    notFound()
  }

  return (
    <div className="bg-background py-16">
      <Container className="max-w-4xl">
        <FadeIn>
          <div className="mb-12">
            <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              {page.title}
            </h1>
            {page.description && (
              <p className="mt-4 text-lg text-muted-foreground">{page.description}</p>
            )}
          </div>
        </FadeIn>

        <FadeIn delay={100}>
          <article className="prose prose-lg max-w-none text-foreground prose-headings:text-foreground prose-p:text-muted-foreground prose-a:text-primary prose-strong:text-foreground prose-li:text-muted-foreground">
            <MDXRemote
              source={page.content}
              components={aboutComponents}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
            />
          </article>
        </FadeIn>
      </Container>
    </div>
  )
}
