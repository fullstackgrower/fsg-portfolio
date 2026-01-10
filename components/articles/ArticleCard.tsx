import Link from 'next/link'
import { Calendar, Clock } from 'lucide-react'
import type { ArticleMeta } from '@/types'
import { getCategory } from '@/lib/config'

interface ArticleCardProps {
  article: ArticleMeta
}

export function ArticleCard({ article }: ArticleCardProps) {
  const category = getCategory(article.category)
  const formattedDate = new Date(article.date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <article className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1">
      {/* Featured image */}
      <div className="overflow-hidden bg-muted">
        {article.featuredImage ? (
          <img
            src={article.featuredImage}
            alt={article.title}
            className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex aspect-video items-center justify-center text-muted-foreground">
            <span className="text-4xl opacity-30">📄</span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-6">
        {/* Category badge */}
        {category && (
          <span className="mb-3 inline-flex w-fit rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary transition-colors group-hover:bg-primary/20">
            {category.label}
          </span>
        )}

        {/* Title */}
        <h3 className="mb-2 text-lg font-semibold text-card-foreground transition-colors group-hover:text-primary">
          <Link href={`/articles/${article.slug}`} className="hover:underline">
            {article.title}
          </Link>
        </h3>

        {/* Description */}
        <p className="mb-4 flex-1 text-sm text-muted-foreground line-clamp-2">
          {article.description}
        </p>

        {/* Meta info */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            {formattedDate}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            {article.readingTime}
          </span>
        </div>
      </div>
    </article>
  )
}
