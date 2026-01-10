'use client'

import { siteConfig } from '@/lib/config'
import { cn } from '@/lib/utils'
import { CategoryIcon } from '@/components/ui'

interface CategoryFilterProps {
  activeCategory: string | null
  onCategoryChange: (category: string | null) => void
}

export function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      <button
        onClick={() => onCategoryChange(null)}
        className={cn(
          'rounded-full px-4 py-2 text-sm font-medium transition-colors',
          activeCategory === null
            ? 'bg-primary text-primary-foreground'
            : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
        )}
      >
        All
      </button>
      {siteConfig.categories.map((category) => (
        <button
          key={category.slug}
          onClick={() => onCategoryChange(category.slug)}
          className={cn(
            'inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-colors',
            activeCategory === category.slug
              ? 'bg-primary text-primary-foreground'
              : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
          )}
        >
          <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />
          {category.label}
        </button>
      ))}
    </div>
  )
}
