'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ExternalLink } from 'lucide-react'
import { siteConfig } from '@/lib/config'
import { cn } from '@/lib/utils'

export function Nav() {
  const pathname = usePathname()

  return (
    <nav className="hidden items-center gap-1 md:flex">
      {siteConfig.nav.map((item) => {
        const isActive = pathname === item.href ||
          (item.href !== '/' && pathname.startsWith(item.href))

        const linkClasses = cn(
          'px-3 py-2 text-sm font-medium rounded-md transition-colors',
          isActive
            ? 'text-foreground bg-muted'
            : 'text-muted-foreground hover:text-foreground hover:bg-muted/50'
        )

        if (item.external) {
          return (
            <a
              key={item.href}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(linkClasses, 'inline-flex items-center gap-1')}
            >
              {item.label}
              <ExternalLink className="h-3 w-3" />
            </a>
          )
        }

        return (
          <Link key={item.href} href={item.href} className={linkClasses}>
            {item.label}
          </Link>
        )
      })}
    </nav>
  )
}
