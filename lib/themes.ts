import type { ColorMode, ThemeInfo, ThemeName } from '@/types'
import { siteConfig } from '@/lib/config'

/**
 * Available color themes with metadata
 */
export const THEMES: ThemeInfo[] = [
  {
    name: 'earthy',
    label: 'Earthy',
    description: 'Warm green and terra cotta tones',
  },
  {
    name: 'ocean',
    label: 'Ocean',
    description: 'Cool blue and teal tones',
  },
  {
    name: 'forest',
    label: 'Forest',
    description: 'Deep green and brown tones',
  },
  {
    name: 'sunset',
    label: 'Sunset',
    description: 'Warm orange and coral tones',
  },
  {
    name: 'lavender',
    label: 'Lavender',
    description: 'Soft purple and pink tones',
  },
  {
    name: 'slate',
    label: 'Slate',
    description: 'Neutral gray tones',
  },
]

/**
 * Default theme name (from site config)
 */
export const DEFAULT_THEME: ThemeName = siteConfig.theme.defaultTheme

/**
 * Default color mode (from site config)
 */
export const DEFAULT_MODE: ColorMode = siteConfig.theme.defaultMode

/**
 * localStorage keys for persistence
 */
export const STORAGE_KEYS = {
  theme: 'fsg-theme',
  mode: 'fsg-mode',
} as const

/**
 * Get theme info by name
 */
export function getThemeInfo(name: ThemeName): ThemeInfo | undefined {
  return THEMES.find((t) => t.name === name)
}

/**
 * Check if a string is a valid theme name
 */
export function isValidTheme(name: string): name is ThemeName {
  return THEMES.some((t) => t.name === name)
}

/**
 * Check if a string is a valid color mode
 */
export function isValidMode(mode: string): mode is ColorMode {
  return mode === 'light' || mode === 'dark' || mode === 'system'
}
