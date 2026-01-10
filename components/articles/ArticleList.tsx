import type { ArticleMeta } from '@/types'
import { ArticleCard } from './ArticleCard'
import { StaggerChildren } from '@/components/animations'

interface ArticleListProps {
  articles: ArticleMeta[]
}

export function ArticleList({ articles }: ArticleListProps) {
  if (articles.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-muted-foreground">No articles found.</p>
      </div>
    )
  }

  return (
    <StaggerChildren className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" staggerDelay={75}>
      {articles.map((article) => (
        <ArticleCard key={article.slug} article={article} />
      ))}
    </StaggerChildren>
  )
}
