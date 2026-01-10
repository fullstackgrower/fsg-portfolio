/**
 * Site Configuration Types
 *
 * Defines the schema for all site-wide settings.
 * Edit site.config.ts to customize for your portfolio.
 */

export interface AuthorConfig {
  name: string
  email?: string
  bio?: string
  avatar?: string
  tag?: string
}

export interface NavItem {
  label: string
  href: string
  external?: boolean
}

export interface CategoryConfig {
  slug: string
  label: string
  description?: string
  icon?: string // Lucide icon name
}

export interface SocialLinks {
  github?: string
  twitter?: string
  linkedin?: string
  email?: string
  rss?: boolean
}

/**
 * Available color themes
 */
export type ThemeName = 'earthy' | 'ocean' | 'forest' | 'sunset' | 'lavender' | 'slate'

/**
 * Color mode preference
 */
export type ColorMode = 'light' | 'dark' | 'system'

export interface ThemeConfig {
  defaultTheme: ThemeName
  defaultMode: ColorMode
  /** Allow visitors to change color theme. Default: false */
  allowThemeSelection?: boolean
}

/**
 * Theme metadata for UI display
 */
export interface ThemeInfo {
  name: ThemeName
  label: string
  description: string
}

/**
 * Featured project highlight on homepage
 * Links to an existing article with project details
 */
export interface FeaturedProjectConfig {
  title: string
  description: string
  image: string
  href: string
}

export interface SiteConfig {
  // Core identity
  name: string
  title: string
  description: string
  url: string

  // Author info
  author: AuthorConfig

  // Navigation
  nav: NavItem[]

  // Content organization
  categories: CategoryConfig[]

  // Social presence
  social: SocialLinks

  // Theming
  theme: ThemeConfig

  // Optional featured project highlight on homepage
  featuredProject?: FeaturedProjectConfig
}
