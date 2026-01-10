import { siteConfig, absoluteUrl } from './config'
import type { Article, Project } from '@/types'

/**
 * Generate WebSite schema for homepage
 */
export function getWebsiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    author: getPersonSchema(),
    potentialAction: {
      '@type': 'SearchAction',
      target: {
        '@type': 'EntryPoint',
        urlTemplate: `${siteConfig.url}/articles?q={search_term_string}`,
      },
      'query-input': 'required name=search_term_string',
    },
  }
}

/**
 * Generate Person schema for author
 */
export function getPersonSchema() {
  return {
    '@type': 'Person',
    name: siteConfig.author.name,
    email: siteConfig.author.email,
    url: siteConfig.url,
  }
}

/**
 * Generate Article schema
 */
export function getArticleSchema(article: Article) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    author: getPersonSchema(),
    datePublished: article.date,
    dateModified: article.date,
    url: absoluteUrl(`/articles/${article.slug}`),
    image: article.featuredImage ? absoluteUrl(article.featuredImage) : undefined,
    publisher: {
      '@type': 'Organization',
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': absoluteUrl(`/articles/${article.slug}`),
    },
    keywords: article.tags.join(', '),
  }
}

/**
 * Generate Project schema (using CreativeWork)
 */
export function getProjectSchema(project: Project) {
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.description,
    author: getPersonSchema(),
    dateCreated: project.date,
    url: absoluteUrl(`/projects/${project.slug}`),
    image: project.featuredImage ? absoluteUrl(project.featuredImage) : undefined,
    keywords: project.technologies.join(', '),
    ...(project.github && { codeRepository: project.github }),
    ...(project.demo && { url: project.demo }),
  }
}

/**
 * Generate BreadcrumbList schema
 */
export function getBreadcrumbSchema(
  items: Array<{ name: string; url: string }>
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  }
}

/**
 * Generate ItemList schema for article/project listings
 */
export function getItemListSchema(
  items: Array<{ title: string; url: string; description: string }>,
  listName: string
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: listName,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(item.url),
      name: item.title,
      description: item.description,
    })),
  }
}
