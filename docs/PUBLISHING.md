# Content Publishing Guide

This guide explains how to create and publish articles and projects on your portfolio.

## Content Structure

```
content/
├── articles/
│   ├── gardening/
│   │   └── my-article.mdx
│   ├── technology/
│   │   └── another-article.mdx
│   └── [category]/
│       └── [article-slug].mdx
└── projects/
    └── [project-slug].mdx
```

## Writing Articles

### 1. Create the File

Create a new `.mdx` file in the appropriate category folder:

```
content/articles/[category]/[slug].mdx
```

The slug becomes the URL: `/articles/[slug]`

### 2. Add Frontmatter

Every article starts with YAML frontmatter:

```yaml
---
title: Your Article Title
description: A brief description for SEO and previews (150-160 characters ideal)
date: "2024-01-15"
category: gardening
tags:
  - composting
  - sustainability
  - beginner
featuredImage: /images/articles/my-article.jpg
published: true
---
```

### Frontmatter Fields

| Field | Required | Description |
|-------|----------|-------------|
| `title` | Yes | Article title (displayed as h1) |
| `description` | Yes | Brief summary for SEO and cards |
| `date` | Yes | Publication date (YYYY-MM-DD format) |
| `category` | Yes | Must match a category slug from `site.config.ts` |
| `tags` | Yes | Array of tags for filtering |
| `featuredImage` | No | Path to hero image (in `/public/images/`) |
| `published` | Yes | Set to `false` to hide from listings |

### 3. Write Content

After the frontmatter, write your article in MDX (Markdown + JSX):

```mdx
---
title: Getting Started with Composting
...
---

Composting is one of the most rewarding practices you can adopt for your garden.

## Why Compost?

There are many reasons to start composting:

- **Reduce waste**: Keep organic matter out of landfills
- **Improve soil**: Add nutrients and beneficial microorganisms

## Getting Started

### Choose Your Method

1. **Traditional bin composting**: A simple enclosed bin
2. **Tumbler composting**: Rotating drum for faster results

> Pro tip: Start small and expand as you learn what works.

### Code Example

If you're tracking compost temperature:

```javascript
const isCompostReady = (temp) => temp < 100 && temp > 70;
```
```

### 4. Add Images

1. Place images in `public/images/articles/`
2. Reference with absolute paths:

```mdx
![Alt text](/images/articles/my-image.jpg)
```

For the featured image, use the same path in frontmatter:

```yaml
featuredImage: /images/articles/my-image.jpg
```

### 5. Preview and Publish

```bash
# Start dev server
npm run dev

# Visit your article
open http://localhost:3000/articles/[slug]
```

When ready:
1. Set `published: true` in frontmatter
2. Commit and push
3. Vercel auto-deploys

## Writing Projects

### 1. Create the File

```
content/projects/[slug].mdx
```

### 2. Add Frontmatter

```yaml
---
title: Smart Irrigation System
description: Automated watering system using soil moisture sensors and weather data.
category: technology
featuredImage: /images/projects/irrigation.jpg
technologies:
  - Arduino
  - Raspberry Pi
  - Python
  - InfluxDB
featured: true
status: "completed"
date: "2024-03-01"
github: "https://github.com/username/irrigation"
demo: "https://demo.example.com"
---
```

### Frontmatter Fields

| Field | Required | Description |
|-------|----------|-------------|
| `title` | Yes | Project name |
| `description` | Yes | Brief summary |
| `category` | Yes | Category slug from config |
| `featuredImage` | Yes | Project thumbnail/hero image |
| `technologies` | Yes | Array of tech used |
| `featured` | Yes | Show on home page (max 3) |
| `status` | Yes | `completed`, `in-progress`, or `planned` |
| `date` | Yes | Project date |
| `github` | No | GitHub repository URL |
| `demo` | No | Live demo URL |

### 3. Write Project Content

```mdx
---
title: Smart Irrigation System
...
---

## Project Overview

This system automates garden watering based on real soil conditions.

## Features

- Real-time soil moisture monitoring
- Weather API integration
- Mobile notifications
- Water usage tracking

## Technical Details

### Hardware

- Arduino Nano for sensor reading
- Raspberry Pi 4 as the main controller
- Capacitive soil moisture sensors

### Software Architecture

The system uses a modular design:

```python
class IrrigationController:
    def should_water(self, zone):
        moisture = self.sensors.read(zone)
        forecast = self.weather.get_forecast()
        return moisture < THRESHOLD and not forecast.rain_expected
```

## Results

Water usage reduced by 40% compared to timer-based irrigation.
```

## MDX Features

### Using JSX Components

MDX allows embedding React components. Custom components in `components/mdx/MDXComponents.tsx` are available:

```mdx
This is a <mark>highlighted</mark> word.

<Callout type="warning">
  This is an important note.
</Callout>
```

### Code Blocks

Syntax highlighting is automatic:

````mdx
```javascript
const greeting = 'Hello, world!';
console.log(greeting);
```
````

### Tables

```mdx
| Feature | Status |
|---------|--------|
| Watering | Done |
| Alerts | In Progress |
```

### Blockquotes

```mdx
> This is a blockquote for important callouts.
```

## Categories

Categories must be defined in `site.config.ts`:

```typescript
categories: [
  { slug: 'gardening', label: 'Gardening', icon: 'Flower2' },
  { slug: 'technology', label: 'Technology', icon: 'Cpu' },
  // Add more as needed
]
```

Content with undefined categories will still work but won't show a category badge.

## Tags

Tags are freeform strings. Use consistent naming:

```yaml
# Good - consistent format
tags:
  - composting
  - soil-health
  - beginner-friendly

# Avoid - inconsistent
tags:
  - Composting
  - soil_health
  - Beginner Friendly
```

## Draft Workflow

### Keep Articles Hidden

Set `published: false` to hide from listings while you work:

```yaml
published: false
```

The article is still accessible via direct URL for previewing.

### Local Preview

```bash
npm run dev
# Visit http://localhost:3000/articles/[slug]
```

### Publishing Checklist

Before setting `published: true`:

- [ ] Title is clear and compelling
- [ ] Description is 150-160 characters
- [ ] Date is correct
- [ ] Category exists in config
- [ ] Tags are relevant and consistent
- [ ] Featured image is added (if desired)
- [ ] Content is proofread
- [ ] Code examples are tested
- [ ] Links work

## SEO Tips

### Title

- Keep under 60 characters
- Include primary keyword
- Make it compelling

### Description

- 150-160 characters ideal
- Include primary keyword naturally
- Write for humans, not search engines

### Images

- Use descriptive filenames: `composting-bin-setup.jpg` not `IMG_1234.jpg`
- Add alt text when embedding in content
- Optimize file size (use tools like ImageOptim)

### URLs

- Slug should be short but descriptive
- Use hyphens between words
- Avoid dates in URLs (content can be updated)

## Troubleshooting

### Article Not Showing

1. Check `published: true` in frontmatter
2. Verify category slug matches config
3. Check for YAML syntax errors in frontmatter
4. Rebuild: `npm run build`

### Images Not Loading

1. Verify file is in `public/images/`
2. Check path starts with `/images/`
3. Verify filename matches exactly (case-sensitive)

### Build Errors

Common issues:

```
Error: Invalid frontmatter
```
- Check YAML syntax (quotes, indentation, colons)

```
Error: Category not found
```
- Add category to `site.config.ts`

### Preview vs Production

If content looks different in preview:
- Clear browser cache
- Run `npm run build && npm start` for production preview
