'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { FileText, FolderKanban, Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SearchResult } from '@/lib/search'

interface SearchDialogProps {
  isOpen: boolean
  onClose: () => void
  searchIndex: SearchResult[]
}

export function SearchDialog({ isOpen, onClose, searchIndex }: SearchDialogProps) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [selectedIndex, setSelectedIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const router = useRouter()

  // Focus input when dialog opens
  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setResults([])
      setSelectedIndex(0)
      setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [isOpen])

  // Perform search
  useEffect(() => {
    if (!query.trim()) {
      setResults([])
      return
    }

    // Dynamic import to avoid SSR issues
    import('fuse.js').then(({ default: Fuse }) => {
      const fuse = new Fuse(searchIndex, {
        keys: [
          { name: 'title', weight: 2 },
          { name: 'description', weight: 1 },
          { name: 'category', weight: 0.5 },
        ],
        threshold: 0.3,
        includeScore: true,
        minMatchCharLength: 2,
      })

      const searchResults = fuse.search(query).slice(0, 8)
      setResults(searchResults.map((r) => r.item))
      setSelectedIndex(0)
    })
  }, [query, searchIndex])

  // Navigate to selected result
  const navigateToResult = useCallback(
    (result: SearchResult) => {
      router.push(result.url)
      onClose()
    },
    [router, onClose]
  )

  // Handle keyboard navigation
  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(e: KeyboardEvent) {
      switch (e.key) {
        case 'ArrowDown':
          e.preventDefault()
          setSelectedIndex((i) => (i < results.length - 1 ? i + 1 : i))
          break
        case 'ArrowUp':
          e.preventDefault()
          setSelectedIndex((i) => (i > 0 ? i - 1 : i))
          break
        case 'Enter':
          e.preventDefault()
          if (results[selectedIndex]) {
            navigateToResult(results[selectedIndex])
          }
          break
        case 'Escape':
          e.preventDefault()
          onClose()
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, results, selectedIndex, navigateToResult, onClose])

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm" onClick={onClose} />

      {/* Dialog */}
      <div className="fixed left-1/2 top-[20%] z-50 w-full max-w-lg -translate-x-1/2 px-4">
        <div className="overflow-hidden rounded-lg border border-border bg-card shadow-lg">
          {/* Search input */}
          <div className="flex items-center border-b border-border px-4">
            <Search className="h-5 w-5 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search articles and projects..."
              className="flex-1 bg-transparent px-4 py-4 text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <button
              onClick={onClose}
              className="rounded p-1 text-muted-foreground hover:text-foreground"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Results */}
          {results.length > 0 && (
            <ul className="max-h-80 overflow-y-auto p-2">
              {results.map((result, index) => (
                <li key={`${result.type}-${result.slug}`}>
                  <button
                    onClick={() => navigateToResult(result)}
                    className={cn(
                      'flex w-full items-start gap-3 rounded-md px-3 py-3 text-left transition-colors',
                      index === selectedIndex
                        ? 'bg-primary/10 text-foreground'
                        : 'text-muted-foreground hover:bg-muted'
                    )}
                  >
                    {result.type === 'article' ? (
                      <FileText className="mt-0.5 h-5 w-5 flex-shrink-0" />
                    ) : (
                      <FolderKanban className="mt-0.5 h-5 w-5 flex-shrink-0" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate font-medium text-foreground">{result.title}</p>
                      <p className="truncate text-sm">{result.description}</p>
                    </div>
                    <span className="flex-shrink-0 rounded bg-muted px-2 py-0.5 text-xs capitalize">
                      {result.type}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {/* Empty state */}
          {query && results.length === 0 && (
            <div className="p-8 text-center text-muted-foreground">
              <p>No results found for &quot;{query}&quot;</p>
            </div>
          )}

          {/* Keyboard hints */}
          <div className="flex items-center justify-between border-t border-border px-4 py-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span>
                <kbd className="rounded bg-muted px-1.5 py-0.5">↑↓</kbd> navigate
              </span>
              <span>
                <kbd className="rounded bg-muted px-1.5 py-0.5">↵</kbd> select
              </span>
            </div>
            <span>
              <kbd className="rounded bg-muted px-1.5 py-0.5">esc</kbd> close
            </span>
          </div>
        </div>
      </div>
    </>
  )
}
