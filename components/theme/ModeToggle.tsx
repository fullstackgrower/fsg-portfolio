'use client'

import { Monitor, Moon, Sun } from 'lucide-react'
import { useTheme } from './useTheme'
import type { ColorMode } from '@/types'

const modes: ColorMode[] = ['light', 'dark', 'system']

const modeIcons = {
  light: Sun,
  dark: Moon,
  system: Monitor,
}

const modeLabels = {
  light: 'Light mode',
  dark: 'Dark mode',
  system: 'System preference',
}

export function ModeToggle() {
  const { mode, setMode } = useTheme()

  const cycleMode = () => {
    const currentIndex = modes.indexOf(mode)
    const nextIndex = (currentIndex + 1) % modes.length
    setMode(modes[nextIndex])
  }

  const Icon = modeIcons[mode]

  return (
    <button
      onClick={cycleMode}
      className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-border bg-background text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      aria-label={modeLabels[mode]}
      title={modeLabels[mode]}
    >
      <Icon className="h-4 w-4" />
    </button>
  )
}
