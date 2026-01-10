import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { MDXRemote } from 'next-mdx-remote/rsc'
import remarkGfm from 'remark-gfm'
import { getArticleBySlug, getArticleSlugs } from '@/lib/articles'
import { generatePageMetadata } from '@/lib/config'
import { getArticleSchema, getBreadcrumbSchema } from '@/lib/jsonld'
import { Container } from '@/components/layout'
import { ArticleHeader } from '@/components/articles'
import { JsonLd } from '@/components/seo'
import { mdxComponents } from '@/components/mdx/MDXComponents'

interface ArticlePageProps {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const slugs = getArticleSlugs()
  return slugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    return generatePageMetadata({
      title: 'Article Not Found',
      path: `/articles/${slug}`,
    })
  }

  return generatePageMetadata({
    title: article.title,
    description: article.description,
    path: `/articles/${slug}`,
    image: article.featuredImage,
    type: 'article',
  })
}

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params
  const article = getArticleBySlug(slug)

  if (!article) {
    notFound()
  }

  const breadcrumbs = [
    { name: 'Home', url: '/' },
    { name: 'Articles', url: '/articles' },
    { name: article.title, url: `/articles/${article.slug}` },
  ]

  return (
    <div className="bg-background py-16">
      <JsonLd data={getArticleSchema(article)} />
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <Container className="max-w-3xl">
        <ArticleHeader article={article} />

        <article className="prose prose-neutral dark:prose-invert max-w-none prose-headings:text-foreground prose-p:text-foreground prose-a:text-primary prose-strong:text-foreground prose-code:text-foreground prose-pre:bg-muted prose-li:text-foreground">
          <MDXRemote
            source={article.content}
            components={mdxComponents}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
          />
        </article>
      </Container>
    </div>
  )
}
