import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { siteConfig } from '@/lib/config'

/**
 * Featured Project Hero Section
 * Displays a prominent highlight for a single project on the homepage
 * Only renders if featuredProject is configured in site.config.ts
 */
export function FeaturedProjectHero() {
  const { featuredProject } = siteConfig

  if (!featuredProject) {
    return null
  }

  return (
    <section className="py-16">
      <div className="mb-6">
        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Featured Project
        </h2>
      </div>

      <Link
        href={featuredProject.href}
        className="group block overflow-hidden rounded-xl border border-border bg-card transition-all duration-300 hover:border-primary/50 hover:shadow-xl"
      >
        {/* Full-width Image */}
        <div className="overflow-hidden bg-muted">
          {featuredProject.image ? (
            <img
              src={featuredProject.image}
              alt={featuredProject.title}
              className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="flex aspect-video w-full items-center justify-center text-muted-foreground">
              No image
            </div>
          )}
        </div>

        {/* Content below image */}
        <div className="p-6 sm:p-8">
          <h3 className="text-xl font-bold text-card-foreground transition-colors group-hover:text-primary sm:text-2xl">
            {featuredProject.title}
          </h3>
          <p className="mt-2 text-muted-foreground">
            {featuredProject.description}
          </p>
          <div className="mt-4">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-primary transition-all group-hover:gap-3">
              Learn more
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </div>
        </div>
      </Link>
    </section>
  )
}
