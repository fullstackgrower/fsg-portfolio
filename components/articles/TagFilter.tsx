'use client'

import { cn } from '@/lib/utils'
import type { ArticleMeta } from '@/types'

interface TagFilterProps {
  articles: ArticleMeta[]
  activeTags: string[]
  onTagsChange: (tags: string[]) => void
}

export function TagFilter({ articles, activeTags, onTagsChange }: TagFilterProps) {
  // Get unique tags from all articles
  const allTags = Array.from(new Set(articles.flatMap((article) => article.tags))).sort()

  if (allTags.length === 0) {
    return null
  }

  const toggleTag = (tag: string) => {
    if (activeTags.includes(tag)) {
      onTagsChange(activeTags.filter((t) => t !== tag))
    } else {
      onTagsChange([...activeTags, tag])
    }
  }

  const clearTags = () => onTagsChange([])

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">Filter by tag:</span>
        {activeTags.length > 0 && (
          <button
            onClick={clearTags}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Clear all
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {allTags.map((tag) => (
          <button
            key={tag}
            onClick={() => toggleTag(tag)}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium transition-colors',
              activeTags.includes(tag)
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            )}
          >
            {tag}
          </button>
        ))}
      </div>
    </div>
  )
}
