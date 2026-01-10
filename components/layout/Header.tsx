'use client'

import { Menu } from 'lucide-react'
import { Logo } from './Logo'
import { Nav } from './Nav'
import { ModeToggle, ThemeSelector } from '@/components/theme'
import { SearchButton, useSearch } from '@/components/search'
import { siteConfig } from '@/lib/config'

interface HeaderProps {
  onMenuClick?: () => void
}

export function Header({ onMenuClick }: HeaderProps) {
  const { openSearch } = useSearch()

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Logo />

        {/* Desktop Navigation */}
        <Nav />

        {/* Right side: Search + Theme controls + Mobile menu button */}
        <div className="flex items-center gap-2">
          <SearchButton onClick={openSearch} />
          {siteConfig.theme.allowThemeSelection && <ThemeSelector />}
          <ModeToggle />

          {/* Mobile menu button - visible on small screens */}
          <button
            onClick={onMenuClick}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </div>
    </header>
  )
}
