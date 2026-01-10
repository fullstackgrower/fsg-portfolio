import Link from 'next/link'
import { Github, Linkedin, Mail, Twitter } from 'lucide-react'
import { siteConfig } from '@/lib/config'
import { CategoryIcon } from '@/components/ui'

/**
 * Displays category cards from site config
 * Usage in MDX: <Categories />
 */
export function Categories() {
  const { categories } = siteConfig

  return (
    <div className="not-prose my-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((category) => (
        <div
          key={category.slug}
          className="rounded-lg border border-border bg-card p-4"
        >
          <h3 className="flex items-center gap-2 font-semibold text-card-foreground">
            <CategoryIcon name={category.icon} className="h-4 w-4 text-primary" />
            {category.label}
          </h3>
          {category.description && (
            <p className="mt-1 text-sm text-muted-foreground">
              {category.description}
            </p>
          )}
        </div>
      ))}
    </div>
  )
}

/**
 * Displays social link buttons from site config
 * Usage in MDX: <SocialLinks />
 */
export function SocialLinks() {
  const { social } = siteConfig

  return (
    <div className="not-prose my-8 flex flex-wrap gap-4">
      {social.github && (
        <a
          href={social.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
        >
          <Github className="h-4 w-4" />
          GitHub
        </a>
      )}
      {social.twitter && (
        <a
          href={social.twitter}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
        >
          <Twitter className="h-4 w-4" />
          Twitter
        </a>
      )}
      {social.linkedin && (
        <a
          href={social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
        >
          <Linkedin className="h-4 w-4" />
          LinkedIn
        </a>
      )}
      {social.email && (
        <a
          href={`mailto:${social.email}`}
          className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-card-foreground transition-colors hover:bg-muted"
        >
          <Mail className="h-4 w-4" />
          Email
        </a>
      )}
    </div>
  )
}

/**
 * Call-to-action section with links to articles and projects
 * Usage in MDX: <CallToAction />
 */
export function CallToAction() {
  return (
    <div className="not-prose my-12 rounded-xl border border-border bg-card p-8 text-center">
      <h2 className="text-xl font-bold text-card-foreground">Ready to explore?</h2>
      <p className="mt-2 text-muted-foreground">
        Check out my latest articles and projects.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <Link
          href="/articles"
          className="inline-flex items-center rounded-lg bg-primary px-6 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Read Articles
        </Link>
        <Link
          href="/projects"
          className="inline-flex items-center rounded-lg border border-border bg-background px-6 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted"
        >
          View Projects
        </Link>
      </div>
    </div>
  )
}
