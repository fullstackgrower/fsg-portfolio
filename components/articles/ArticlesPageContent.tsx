'use client'

import { useState } from 'react'
import type { ArticleMeta } from '@/types'
import { ArticleList } from './ArticleList'
import { CategoryFilter } from './CategoryFilter'
import { TagFilter } from './TagFilter'

interface ArticlesPageContentProps {
  articles: ArticleMeta[]
}

export function ArticlesPageContent({ articles }: ArticlesPageContentProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeTags, setActiveTags] = useState<string[]>([])

  const filteredArticles = articles.filter((article) => {
    // Filter by category
    if (activeCategory && article.category !== activeCategory) {
      return false
    }
    // Filter by tags (article must have ALL selected tags)
    if (activeTags.length > 0 && !activeTags.every((tag) => article.tags.includes(tag))) {
      return false
    }
    return true
  })

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <CategoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        <TagFilter articles={articles} activeTags={activeTags} onTagsChange={setActiveTags} />
      </div>
      <ArticleList articles={filteredArticles} />
    </div>
  )
}
