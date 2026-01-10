# Portfolio Template

A modern, customizable portfolio template built with Next.js 16, React 19, and Tailwind CSS 4. Features MDX content, 6 color themes, full-text search, and one-click Vercel deployment.

## Features

- **MDX Content**: Write articles and projects in Markdown with React components
- **6 Color Themes**: Earthy, Ocean, Forest, Sunset, Lavender, and Slate
- **Dark/Light Mode**: System preference detection with manual toggle
- **Full-Text Search**: Fuzzy search with Cmd+K shortcut
- **SEO Optimized**: Dynamic OG images, JSON-LD, RSS feed, sitemap
- **Animations**: Smooth page transitions and scroll reveals
- **Analytics Ready**: Vercel Analytics and Speed Insights pre-configured
- **Type Safe**: Full TypeScript coverage

![Portfolio Template Screenshot](public/images/screenshot.png)

## Quick Start

### 1. Clone and Install

```bash
git clone https://github.com/fullstackgrower/fsg-portfolio.git my-portfolio
cd my-portfolio
npm install
```

### 2. Configure Your Site

Edit `site.config.ts`:

```typescript
export const siteConfig: SiteConfig = {
  name: 'Your Name',
  title: 'Your Portfolio',
  description: 'Your portfolio description',
  url: 'https://yoursite.com',
  author: {
    name: 'Your Name',
    email: 'you@example.com',
  },
  // ... customize navigation, categories, social links
}
```

### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your site.

### 4. Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/fullstackgrower/fsg-portfolio)

Or deploy manually:

```bash
npm i -g vercel
vercel
```

## Project Structure

```
├── app/                    # Next.js pages
├── components/             # React components
├── content/
│   ├── articles/          # MDX articles by category
│   └── projects/          # MDX project pages
├── docs/                   # Documentation
├── lib/                    # Utilities and helpers
├── public/images/          # Static images
├── types/                  # TypeScript definitions
└── site.config.ts          # Site configuration
```

## Writing Content

### Articles

Create `content/articles/[category]/[slug].mdx`:

```yaml
---
title: My Article Title
description: Brief description for SEO
date: "2024-01-15"
category: technology
tags:
  - react
  - tutorial
published: true
---

Your content here...
```

### Projects

Create `content/projects/[slug].mdx`:

```yaml
---
title: Project Name
description: Project description
category: technology
technologies:
  - React
  - Node.js
status: "completed"
featured: true
date: "2024-01-15"
github: "https://github.com/..."
---

Project details here...
```

## Customization

### Themes

Set default theme in `site.config.ts`:

```typescript
theme: {
  defaultTheme: 'ocean',  // earthy | ocean | forest | sunset | lavender | slate
  defaultMode: 'system',  // light | dark | system
  allowThemeSelection: false,  // Set to true to let visitors change color themes
}
```

By default, only the light/dark mode toggle is shown to visitors. The color theme is fixed to your `defaultTheme`. Set `allowThemeSelection: true` if you want visitors to be able to switch between all 6 color themes.

### Categories

Add or modify categories:

```typescript
categories: [
  { slug: 'tech', label: 'Technology', icon: 'Cpu' },
  { slug: 'design', label: 'Design', icon: 'Palette' },
]
```

> **Important:** The `category` field must exactly match a category `slug` defined in your `site.config.ts`. If they don't match, search and filtering won't work correctly. See [Categories](#categories) below for configuration.

Browse available icons at [lucide.dev/icons](https://lucide.dev/icons). To add a new icon, import it in `components/ui/CategoryIcon.tsx`.

### Navigation

Customize header navigation:

```typescript
nav: [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/articles' },
  { label: 'Work', href: '/projects' },
]
```

### Featured Project

Optionally highlight a single project on the homepage with a hero section:

```typescript
featuredProject: {
  title: 'My Awesome Project',
  description: 'A brief one-liner about this project',
  image: '/images/featured-project.jpg',
  href: '/articles/my-project-article',
},
```

This section appears above the Projects list. Remove or comment out to hide it.

## Documentation

- [Architecture Guide](./docs/ARCHITECTURE.md) - Technical overview
- [Deployment Guide](./docs/DEPLOYMENT.md) - Vercel setup and configuration
- [Publishing Guide](./docs/PUBLISHING.md) - Content creation workflow

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| Next.js | 16.x | React framework |
| React | 19.x | UI library |
| Tailwind CSS | 4.x | Styling |
| TypeScript | 5.x | Type safety |
| MDX | - | Content format |
| Fuse.js | 7.x | Search |

## Commands

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## License

MIT License - feel free to use this template for personal or commercial projects.

## Credits

Built with Next.js, Tailwind CSS, and MDX. Icons by Lucide.


---

| 🪴 **Planted by [FullStackGrower](https://github.com/fullstackgrower/)** | 🤖 **Grown via AI Collective** |
| :--- | :--- |
| Conceived, architected, and curated by a human developer. | Nurtured through the orchestrated intelligence of Claude, Gemini, and GPT. |

---