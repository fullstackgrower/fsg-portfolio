# Deployment Guide

This guide covers deploying the FullStackGrower Portfolio template to Vercel.

## Prerequisites

- Node.js 18.x or higher
- npm or yarn
- Git repository (GitHub, GitLab, or Bitbucket)
- Vercel account (free tier works)

## Quick Start

### 1. Fork or Clone the Repository

```bash
# Clone the template (replace with actual repo URL)
git clone https://github.com/YOUR_USERNAME/fsg-portfolio.git my-portfolio
cd my-portfolio

# Install dependencies
npm install

# Start development server
npm run dev
```

### 2. Customize Configuration

Edit `site.config.ts` with your information:

```typescript
export const siteConfig: SiteConfig = {
  name: 'Your Name',
  title: 'Your Portfolio Title',
  description: 'Your portfolio description',
  url: 'https://yourdomain.com',
  author: {
    name: 'Your Name',
    email: 'you@example.com',
    bio: 'Your bio here',
  },
  // ... customize navigation, categories, social links, theme
}
```

### 3. Deploy to Vercel

**Option A: Vercel Dashboard**

1. Push your code to GitHub/GitLab/Bitbucket
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Vercel auto-detects Next.js - click Deploy

**Option B: Vercel CLI**

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy (follow prompts)
vercel

# Deploy to production
vercel --prod
```

## Environment Variables

No environment variables are required for basic deployment. Optional variables:

| Variable | Purpose | Required |
|----------|---------|----------|
| `VERCEL_ANALYTICS_ID` | Custom analytics ID | No (auto-configured) |

## Branch Deployment Strategy

The template is configured for branch-based deployments in `vercel.json`:

```json
{
  "git": {
    "deploymentEnabled": {
      "main": true,
      "develop": true
    }
  }
}
```

| Branch | Environment | URL |
|--------|-------------|-----|
| `main` | Production | yourdomain.com |
| `develop` | Preview | develop-yourdomain.vercel.app |
| Feature branches | Preview | branch-name-yourdomain.vercel.app |

### Recommended Workflow

1. Create feature branches from `develop`
2. Push to get preview deployments
3. Merge to `develop` for staging
4. Merge `develop` to `main` for production

## Custom Domain Setup

### 1. Add Domain in Vercel

1. Go to Project Settings > Domains
2. Add your domain (e.g., `yourdomain.com`)
3. Also add `www.yourdomain.com` if desired

### 2. Configure DNS

**For apex domain (yourdomain.com):**
```
Type: A
Name: @
Value: 76.76.21.21
```

**For www subdomain:**
```
Type: CNAME
Name: www
Value: cname.vercel-dns.com
```

### 3. Update Site Config

Update `url` in `site.config.ts`:

```typescript
url: 'https://yourdomain.com',
```

Rebuild and redeploy for the change to take effect.

## Security Headers

The template includes security headers in `vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" }
      ]
    }
  ]
}
```

## Caching Configuration

Static assets are cached for optimal performance:

| Path | Cache Duration |
|------|----------------|
| `/images/*` | 1 year (immutable) |
| `/_next/static/*` | 1 year (immutable) |

## Analytics

Vercel Analytics and Speed Insights are pre-configured:

- **Analytics**: Page views, unique visitors, top pages
- **Speed Insights**: Core Web Vitals, performance metrics

View analytics in your Vercel dashboard under the Analytics tab.

## Troubleshooting

### Build Fails

1. Check that all dependencies are in `package.json`
2. Verify MDX frontmatter syntax is valid YAML
3. Check for TypeScript errors: `npm run build`

### Images Not Loading

1. Ensure images are in `public/images/`
2. Reference with absolute paths: `/images/example.jpg`
3. Check file extensions match exactly (case-sensitive)

### 404 on Article/Project Pages

1. Verify MDX files are in correct directories
2. Check `published: true` in article frontmatter
3. Rebuild to regenerate static pages

### Theme Not Persisting

1. Check browser localStorage is enabled
2. Clear localStorage and refresh
3. Verify `ThemeProvider` wraps the app

## Monitoring

### Vercel Dashboard

- **Deployments**: View deployment history and logs
- **Analytics**: Traffic and performance metrics
- **Logs**: Runtime logs and errors
- **Usage**: Bandwidth and function usage

### Build Logs

If deployment fails, check build logs:

1. Go to Deployments tab
2. Click on failed deployment
3. Expand "Building" step for detailed logs

## Updating the Template

To pull updates from the upstream template:

```bash
# Add upstream remote (one time, replace with actual template repo URL)
git remote add upstream https://github.com/TEMPLATE_OWNER/fsg-portfolio.git

# Fetch upstream changes
git fetch upstream

# Merge updates (review changes carefully)
git merge upstream/main

# Resolve any conflicts, then deploy
git push
```
