'use client'

import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import type { ColorMode, ThemeName } from '@/types'
import { DEFAULT_MODE, DEFAULT_THEME, isValidMode, isValidTheme, STORAGE_KEYS } from '@/lib/themes'

export interface ThemeContextValue {
  theme: ThemeName
  setTheme: (theme: ThemeName) => void
  mode: ColorMode
  setMode: (mode: ColorMode) => void
  resolvedMode: 'light' | 'dark'
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

interface ThemeProviderProps {
  children: React.ReactNode
  defaultTheme?: ThemeName
  defaultMode?: ColorMode
}

// Initialize state from localStorage (client-side only)
function getInitialTheme(defaultTheme: ThemeName): ThemeName {
  if (typeof window === 'undefined') return defaultTheme
  const stored = localStorage.getItem(STORAGE_KEYS.theme)
  return stored && isValidTheme(stored) ? stored : defaultTheme
}

function getInitialMode(defaultMode: ColorMode): ColorMode {
  if (typeof window === 'undefined') return defaultMode
  const stored = localStorage.getItem(STORAGE_KEYS.mode)
  return stored && isValidMode(stored) ? stored : defaultMode
}

export function ThemeProvider({
  children,
  defaultTheme = DEFAULT_THEME,
  defaultMode = DEFAULT_MODE,
}: ThemeProviderProps) {
  const [theme, setThemeState] = useState<ThemeName>(() => getInitialTheme(defaultTheme))
  const [mode, setModeState] = useState<ColorMode>(() => getInitialMode(defaultMode))
  const [resolvedMode, setResolvedMode] = useState<'light' | 'dark'>('light')

  // Resolve system preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

    const updateResolvedMode = () => {
      if (mode === 'system') {
        setResolvedMode(mediaQuery.matches ? 'dark' : 'light')
      } else {
        setResolvedMode(mode)
      }
    }

    updateResolvedMode()
    mediaQuery.addEventListener('change', updateResolvedMode)

    return () => mediaQuery.removeEventListener('change', updateResolvedMode)
  }, [mode])

  // Apply theme and mode to document
  useEffect(() => {
    const root = document.documentElement

    // Set data-theme attribute
    root.setAttribute('data-theme', theme)

    // Set dark class based on resolved mode
    if (resolvedMode === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
  }, [theme, resolvedMode])

  const setTheme = useCallback((newTheme: ThemeName) => {
    setThemeState(newTheme)
    localStorage.setItem(STORAGE_KEYS.theme, newTheme)
  }, [])

  const setMode = useCallback((newMode: ColorMode) => {
    setModeState(newMode)
    localStorage.setItem(STORAGE_KEYS.mode, newMode)
  }, [])

  const value = useMemo(
    () => ({
      theme,
      setTheme,
      mode,
      setMode,
      resolvedMode,
    }),
    [theme, setTheme, mode, setMode, resolvedMode]
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}
