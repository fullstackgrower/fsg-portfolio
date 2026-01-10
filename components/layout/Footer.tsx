import Link from 'next/link'
import { siteConfig } from '@/lib/config'
import { Container } from './Container'
import { SocialLinks } from './SocialLinks'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-border bg-muted/30">
      <Container className="py-12">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          {/* Site info */}
          <div className="flex flex-col items-center gap-4 md:items-start">
            <Link href="/" className="text-lg font-semibold text-foreground">
              {siteConfig.name}
            </Link>
            <p className="max-w-xs text-center text-sm text-muted-foreground md:text-left">
              {siteConfig.author.bio}
            </p>
          </div>

          {/* Navigation */}
          <nav className="flex flex-wrap justify-center gap-x-8 gap-y-2">
            {siteConfig.nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Social links */}
          <SocialLinks />
        </div>

        {/* Tag lines */}
        {(siteConfig.author.tag) && (
          <div className="mt-8 text-center">
            {siteConfig.author.tag && (
              <p className="text-sm text-muted-foreground">{siteConfig.author.tag}</p>
            )}
          </div>
        )}

        {/* Copyright */}
        <div className="mt-8 border-t border-border pt-8 text-center">
          <p className="text-sm text-muted-foreground">
            &copy; {currentYear} {siteConfig.name}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  )
}
