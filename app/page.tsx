import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { siteConfig } from '@/lib/config'
import { getWebsiteSchema } from '@/lib/jsonld'
import { FeaturedProjectHero, FeaturedProjects } from '@/components/projects'
import { JsonLd } from '@/components/seo'
import { FadeIn, ScrollReveal, StaggerChildren } from '@/components/animations'
import { CategoryIcon } from '@/components/ui'

export default function Home() {
  return (
    <div className="flex-1 bg-background">
      <JsonLd data={getWebsiteSchema()} />
      {/* Hero Section */}
      <section className="px-4 py-16 sm:py-24">
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
          <FadeIn delay={0} duration={600}>
            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              {siteConfig.name}
            </h1>
          </FadeIn>
          <FadeIn delay={100} duration={600}>
            <p className="max-w-xl text-lg text-muted-foreground">{siteConfig.description}</p>
          </FadeIn>

          <FadeIn delay={200} duration={600}>
            <div className="flex flex-wrap justify-center gap-3">
              {siteConfig.categories.map((category) => (
                <span
                  key={category.slug}
                  className="inline-flex items-center gap-1.5 rounded-full bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground"
                >
                  <CategoryIcon name={category.icon} className="h-3.5 w-3.5" />
                  {category.label}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={300} duration={600}>
            <div className="mt-4 flex gap-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:bg-primary/90 hover:gap-3"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 text-sm font-medium text-card-foreground transition-all hover:bg-muted hover:border-primary/30"
              >
                Read Articles
              </Link>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Featured Project Hero (optional - configured in site.config.ts) */}
      <ScrollReveal className="mx-auto max-w-6xl px-4">
        <FeaturedProjectHero />
      </ScrollReveal>

      {/* Projects Section */}
      <ScrollReveal className="mx-auto max-w-6xl px-4">
        <FeaturedProjects />
      </ScrollReveal>

      {/* Quick Links Section */}
      <section className="mx-auto max-w-6xl px-4 py-16">
        <StaggerChildren className="grid gap-4 sm:grid-cols-3" staggerDelay={100}>
          <Link
            href="/articles"
            className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1"
          >
            <h3 className="font-semibold text-card-foreground transition-colors group-hover:text-primary">
              Articles
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Insights on sustainable living and technology
            </p>
          </Link>
          <Link
            href="/projects"
            className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1"
          >
            <h3 className="font-semibold text-card-foreground transition-colors group-hover:text-primary">
              Projects
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Hands-on builds from garden to smart home
            </p>
          </Link>
          <Link
            href="/about"
            className="group flex flex-col overflow-hidden rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:border-primary/50 hover:shadow-lg hover:-translate-y-1"
          >
            <h3 className="font-semibold text-card-foreground transition-colors group-hover:text-primary">
              About
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              The journey of a full stack grower
            </p>
          </Link>
        </StaggerChildren>
      </section>

    </div>
  )
}
