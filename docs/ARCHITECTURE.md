# Architecture Guide

This document explains the technical architecture of the FullStackGrower Portfolio template.

## Tech Stack

| Layer | Technology | Version |
|-------|------------|---------|
| Framework | Next.js (App Router) | 16.x |
| Runtime | React | 19.x |
| Styling | Tailwind CSS | 4.x |
| Language | TypeScript | 5.x |
| Content | MDX with gray-matter | - |
| Search | Fuse.js | 7.x |
| Analytics | Vercel Analytics | 1.x |
| Icons | Lucide React | - |

## Directory Structure

```
fsg-portfolio/
├── app/                    # Next.js App Router pages
│   ├── articles/           # Article listing and detail pages
│   ├── projects/           # Project listing and detail pages
│   ├── feed.xml/           # RSS feed route
│   ├── og/                 # Dynamic OG image generation
│   ├── layout.tsx          # Root layout with providers
│   ├── page.tsx            # Home page
│   ├── robots.ts           # Robots.txt generation
│   └── sitemap.ts          # Sitemap generation
├── components/
│   ├── animations/         # FadeIn, ScrollReveal, StaggerChildren
│   ├── articles/           # ArticleCard, ArticleList, filters
│   ├── layout/             # Header, Footer, Nav, Container
│   ├── mdx/                # MDX component overrides
│   ├── projects/           # ProjectCard, ProjectList, filters
│   ├── search/             # SearchDialog, SearchProvider
│   ├── seo/                # JsonLd, ShareButtons
│   └── theme/              # ThemeProvider, ModeToggle, selectors
├── content/
│   ├── articles/           # MDX articles organized by category
│   │   ├── gardening/
│   │   ├── technology/
│   │   └── ...
│   └── projects/           # MDX project pages
├── lib/                    # Utility functions
│   ├── articles.ts         # Article parsing and queries
│   ├── config.ts           # Site config helpers
│   ├── jsonld.ts           # JSON-LD schema generators
│   ├── projects.ts         # Project parsing and queries
│   ├── search.ts           # Search index generation
│   ├── themes.ts           # Theme definitions
│   └── utils.ts            # General utilities (cn, etc.)
├── public/                 # Static assets
│   └── images/             # Article and project images
├── types/                  # TypeScript type definitions
│   ├── article.ts          # Article types
│   ├── config.ts           # Config types
│   └── project.ts          # Project types
├── site.config.ts          # Main configuration file
└── vercel.json             # Vercel deployment config
```

## Core Concepts

### 1. Configuration-Driven Design

All site customization flows through `site.config.ts`:

```typescript
export const siteConfig: SiteConfig = {
  name: 'Your Site Name',
  title: 'Your Site Title',
  description: 'Your site description',
  url: 'https://yoursite.com',
  author: { name: 'Your Name', email: 'you@email.com' },
  nav: [{ label: 'Home', href: '/' }, ...],
  categories: [{ slug: 'tech', label: 'Technology', ... }, ...],
  social: { github: '...', twitter: '...' },
  theme: { defaultTheme: 'earthy', defaultMode: 'system', allowThemeSelection: false },
}
```

### 2. Content as MDX Files

Articles and projects are MDX files with YAML frontmatter:

**Article frontmatter:**
```yaml
---
title: Article Title
description: Brief description
date: "2024-01-15"
category: gardening
tags:
  - composting
  - sustainability
featuredImage: /images/articles/example.jpg
published: true
---
```

**Project frontmatter:**
```yaml
---
title: Project Title
description: Brief description
category: technology
featuredImage: /images/projects/example.jpg
technologies:
  - React
  - Node.js
featured: true
status: "completed"  # completed | in-progress | planned
date: "2024-01-15"
github: "https://github.com/..."
demo: "https://demo.example.com"
---
```

### 3. Theme System

Six color themes with light/dark mode support:

| Theme | Description |
|-------|-------------|
| earthy | Warm browns and greens |
| ocean | Cool blues and teals |
| forest | Deep greens |
| sunset | Orange and amber tones |
| lavender | Purple and violet |
| slate | Neutral grays |

Themes are implemented via CSS custom properties in `app/globals.css` and toggled by `ThemeProvider`.

By default, visitors can only toggle light/dark mode. Set `allowThemeSelection: true` in the config to show the color theme picker.

### 4. Component Architecture

Components follow a layered pattern:

```
Page (app/articles/page.tsx)
  └── PageContent (ArticlesPageContent - client component)
        ├── Filters (CategoryFilter, TagFilter)
        └── List (ArticleList)
              └── Cards (ArticleCard)
```

- **Server Components**: Pages that fetch data
- **Client Components**: Interactive UI (filters, search, theme toggle)
- **Shared Components**: Layout, animations, MDX overrides

### 5. Search Implementation

Search is built with Fuse.js for fuzzy matching:

1. `lib/search.ts` generates a search index at build time
2. Index is passed from server layout to client `SearchProvider`
3. `SearchDialog` performs client-side fuzzy search
4. Results link to article/project pages

### 6. SEO Strategy

Multiple layers of SEO optimization:

- **Metadata**: Generated via `generateMetadata()` for each page
- **OG Images**: Dynamic generation at `/og` route (edge runtime)
- **JSON-LD**: Structured data for articles, projects, breadcrumbs
- **RSS Feed**: Available at `/feed.xml`
- **Sitemap**: Auto-generated at `/sitemap.xml`

## Data Flow

```
MDX Files (content/)
    ↓
gray-matter (parse frontmatter)
    ↓
lib/articles.ts, lib/projects.ts (type-safe data)
    ↓
Page Components (fetch and render)
    ↓
next-mdx-remote (render MDX content)
```

## Performance Optimizations

1. **Static Generation**: All article/project pages are pre-rendered
2. **Image Optimization**: Next.js Image component (when used)
3. **Code Splitting**: Automatic via App Router
4. **Caching Headers**: Configured in `vercel.json` for static assets
5. **Edge Runtime**: OG image generation runs on edge

## Type Safety

All content types are fully typed:

```typescript
// types/article.ts
interface ArticleMeta {
  slug: string
  title: string
  description: string
  date: string
  category: string
  tags: string[]
  readingTime: string
  featuredImage?: string
  published: boolean
}

// types/project.ts
interface ProjectMeta {
  slug: string
  title: string
  description: string
  date: string
  category: string
  technologies: string[]
  status: 'completed' | 'in-progress' | 'planned'
  featured: boolean
  github?: string
  demo?: string
  featuredImage?: string
}
```

## Extending the Template

### Adding a New Content Type

1. Create type definition in `types/`
2. Create content parser in `lib/`
3. Add content directory in `content/`
4. Create list/detail pages in `app/`
5. Create card/list components in `components/`

### Adding a New Theme

1. Add theme name to `ThemeName` type in `types/config.ts`
2. Add theme info to `themes` array in `lib/themes.ts`
3. Add CSS variables for light/dark modes in `app/globals.css`

### Customizing MDX Components

Edit `components/mdx/MDXComponents.tsx` to override default HTML elements or add custom components available in MDX files.
