import Link from 'next/link'
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react'
import type { Article } from '@/types'
import { absoluteUrl, getCategory } from '@/lib/config'
import { ShareButtons } from '@/components/seo'

interface ArticleHeaderProps {
  article: Article
}

export function ArticleHeader({ article }: ArticleHeaderProps) {
  const category = getCategory(article.category)
  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <header className="mb-8 border-b border-border pb-8">
      {/* Back link */}
      <Link
        href="/articles"
        className="mb-6 inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to articles
      </Link>

      {/* Category */}
      {category && (
        <div className="mb-4">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
            {category.label}
          </span>
        </div>
      )}

      {/* Title */}
      <h1 className="mb-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
        {article.title}
      </h1>

      {/* Description */}
      <p className="mb-6 text-lg text-muted-foreground">{article.description}</p>

      {/* Meta */}
      <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-4 w-4" />
          {formattedDate}
        </span>
        <span className="flex items-center gap-1.5">
          <Clock className="h-4 w-4" />
          {article.readingTime}
        </span>
        {article.author && (
          <span className="flex items-center gap-1.5">
            By {article.author}
          </span>
        )}
      </div>

      {/* Tags */}
      {article.tags.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <Tag className="h-4 w-4 text-muted-foreground" />
          {article.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Share buttons */}
      <ShareButtons
        url={absoluteUrl(`/articles/${article.slug}`)}
        title={article.title}
        description={article.description}
        className="mt-6"
      />

      {/* Featured image */}
      {article.featuredImage && (
        <div className="mt-8 overflow-hidden rounded-lg">
          <img
            src={article.featuredImage}
            alt={article.title}
            className="w-full h-auto"
          />
        </div>
      )}
    </header>
  )
}
