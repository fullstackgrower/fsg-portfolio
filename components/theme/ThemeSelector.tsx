'use client'

import { Check, Palette } from 'lucide-react'
import { useState } from 'react'
import { useTheme } from './useTheme'
import { THEMES } from '@/lib/themes'
import type { ThemeName } from '@/types'

export function ThemeSelector() {
  const { theme, setTheme } = useTheme()
  const [isOpen, setIsOpen] = useState(false)

  const handleSelect = (themeName: ThemeName) => {
    setTheme(themeName)
    setIsOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex h-9 items-center gap-2 rounded-md border border-border bg-background px-3 text-sm text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        aria-label="Select theme"
        aria-expanded={isOpen}
      >
        <Palette className="h-4 w-4" />
        <span className="capitalize">{theme}</span>
      </button>

      {isOpen && (
        <>
          {/* Backdrop to close on click outside */}
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />

          {/* Dropdown */}
          <div className="absolute right-0 z-50 mt-2 w-48 rounded-md border border-border bg-card p-1 shadow-lg">
            {THEMES.map((t) => (
              <button
                key={t.name}
                onClick={() => handleSelect(t.name)}
                className="flex w-full items-center gap-2 rounded-sm px-2 py-1.5 text-sm text-card-foreground transition-colors hover:bg-muted"
              >
                <ThemeSwatch theme={t.name} />
                <span className="flex-1 text-left">{t.label}</span>
                {theme === t.name && <Check className="h-4 w-4 text-primary" />}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

/**
 * Small color swatch showing theme's primary color
 */
function ThemeSwatch({ theme }: { theme: ThemeName }) {
  // Map theme names to their primary HSL values
  const swatchColors: Record<ThemeName, string> = {
    earthy: 'hsl(142 45% 28%)',
    ocean: 'hsl(210 80% 40%)',
    forest: 'hsl(150 50% 25%)',
    sunset: 'hsl(20 80% 45%)',
    lavender: 'hsl(270 50% 50%)',
    slate: 'hsl(215 25% 35%)',
  }

  return (
    <span
      className="h-4 w-4 rounded-full border border-border"
      style={{ backgroundColor: swatchColors[theme] }}
    />
  )
}
