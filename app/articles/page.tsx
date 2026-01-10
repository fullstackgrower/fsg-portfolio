import type { Metadata } from 'next'
import { generatePageMetadata } from '@/lib/config'
import { getAllArticleMeta } from '@/lib/articles'
import { Container } from '@/components/layout'
import { ArticlesPageContent } from '@/components/articles'

export const metadata: Metadata = generatePageMetadata({
  title: 'Articles',
  description: 'Insights on sustainable living, technology, and hands-on projects.',
  path: '/articles',
})

export default function ArticlesPage() {
  const articles = getAllArticleMeta()

  return (
    <div className="bg-background py-16">
      <Container>
        <div className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            Articles
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Insights on sustainable living, technology, and hands-on projects.
          </p>
        </div>

        <ArticlesPageContent articles={articles} />
      </Container>
    </div>
  )
}
