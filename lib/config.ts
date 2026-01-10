import type { Metadata } from 'next'
import { siteConfig } from '@/site.config'
import type { CategoryConfig } from '@/types'

// Re-export config for direct access
export { siteConfig }

// ============================================================================
// Category Helpers
// ============================================================================

/**
 * Get category configuration by slug
 */
export function getCategory(slug: string): CategoryConfig | undefined {
  return siteConfig.categories.find((cat) => cat.slug === slug)
}

/**
 * Get all category slugs (useful for generateStaticParams)
 */
export function getCategorySlugs(): string[] {
  return siteConfig.categories.map((cat) => cat.slug)
}

/**
 * Check if a slug is a valid category
 */
export function isValidCategory(slug: string): boolean {
  return siteConfig.categories.some((cat) => cat.slug === slug)
}

// ============================================================================
// URL Helpers
// ============================================================================

/**
 * Build absolute URL from path
 */
export function absoluteUrl(path: string): string {
  const baseUrl = siteConfig.url.replace(/\/$/, '')
  const cleanPath = path.startsWith('/') ? path : `/${path}`
  return `${baseUrl}${cleanPath}`
}

// ============================================================================
// Metadata Helpers
// ============================================================================

interface MetadataOptions {
  title?: string
  description?: string
  path?: string
  image?: string
  noIndex?: boolean
  type?: 'page' | 'article' | 'project'
}

/**
 * Generate dynamic OG image URL
 */
export function getOgImageUrl(options: {
  title?: string
  description?: string
  type?: string
}): string {
  const params = new URLSearchParams()
  if (options.title) params.set('title', options.title)
  if (options.description) params.set('description', options.description)
  if (options.type) params.set('type', options.type)
  return absoluteUrl(`/og?${params.toString()}`)
}

/**
 * Generate Next.js Metadata object for pages
 */
export function generatePageMetadata(options: MetadataOptions = {}): Metadata {
  const { title, description, path = '', image, noIndex = false, type = 'page' } = options

  const pageTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title
  const pageDescription = description || siteConfig.description
  const pageUrl = absoluteUrl(path)

  // Use provided image or generate dynamic OG image
  const ogImageUrl = image
    ? image.startsWith('http')
      ? image
      : absoluteUrl(image)
    : getOgImageUrl({ title: title || siteConfig.name, description: pageDescription, type })

  const metadata: Metadata = {
    title: pageTitle,
    description: pageDescription,
    authors: [{ name: siteConfig.author.name }],
    creator: siteConfig.author.name,
    metadataBase: new URL(siteConfig.url),
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      type: type === 'article' ? 'article' : 'website',
      locale: 'en_US',
      url: pageUrl,
      title: pageTitle,
      description: pageDescription,
      siteName: siteConfig.name,
      images: [{ url: ogImageUrl, width: 1200, height: 630 }],
    },
    twitter: {
      card: 'summary_large_image',
      title: pageTitle,
      description: pageDescription,
      images: [ogImageUrl],
    },
  }

  if (noIndex) {
    metadata.robots = {
      index: false,
      follow: false,
    }
  }

  return metadata
}

// ============================================================================
// Build-Time Validation
// ============================================================================

function validateConfig(): void {
  const errors: string[] = []

  // Required fields
  if (!siteConfig.name) errors.push('siteConfig.name is required')
  if (!siteConfig.url) errors.push('siteConfig.url is required')
  if (!siteConfig.description) errors.push('siteConfig.description is required')

  // URL format
  try {
    new URL(siteConfig.url)
  } catch {
    errors.push(`siteConfig.url is not a valid URL: ${siteConfig.url}`)
  }

  // Unique category slugs
  const slugs = siteConfig.categories.map((c) => c.slug)
  const uniqueSlugs = new Set(slugs)
  if (slugs.length !== uniqueSlugs.size) {
    errors.push('siteConfig.categories contains duplicate slugs')
  }

  // Navigation items have required fields
  for (const nav of siteConfig.nav) {
    if (!nav.label || !nav.href) {
      errors.push(`Navigation item missing label or href: ${JSON.stringify(nav)}`)
    }
  }

  // Fail build if errors
  if (errors.length > 0) {
    throw new Error(`Site configuration errors:\n${errors.map((e) => `  - ${e}`).join('\n')}`)
  }
}

// Run validation on module load
validateConfig()
