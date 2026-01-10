import Link from 'next/link'
import { Home, Sprout, Search } from 'lucide-react'
import { Container } from '@/components/layout'

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center bg-background">
      <Container className="max-w-2xl text-center">
        {/* Fun illustration */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <span className="text-[120px] leading-none">🌱</span>
            <span className="absolute -right-4 -top-2 text-4xl">?</span>
          </div>
        </div>

        {/* Error code */}
        <h1 className="mb-4 text-7xl font-bold text-primary">404</h1>

        {/* Funny message */}
        <h2 className="mb-4 text-2xl font-semibold text-foreground">
          Oops! This seed hasn't sprouted yet
        </h2>

        <p className="mb-8 text-lg text-muted-foreground">
          Looks like this page is still germinating, got composted,
          or maybe a curious bee flew off with it.
          Don't worry — there's plenty more growing in our garden!
        </p>

        {/* Action buttons */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <Home className="h-4 w-4" />
            Back to Garden
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 font-medium text-card-foreground transition-colors hover:bg-muted"
          >
            <Sprout className="h-4 w-4" />
            Explore Projects
          </Link>
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-6 py-3 font-medium text-card-foreground transition-colors hover:bg-muted"
          >
            <Search className="h-4 w-4" />
            Browse Articles
          </Link>
        </div>

        {/* Extra fun line */}
        <p className="mt-12 text-sm text-muted-foreground">
          Pro tip: Even the best gardens have empty plots. It's all part of the growth process!
        </p>
      </Container>
    </div>
  )
}
