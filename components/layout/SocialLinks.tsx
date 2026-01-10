import { Github, Twitter, Linkedin, Mail, Rss } from 'lucide-react'
import { siteConfig } from '@/lib/config'
import { cn } from '@/lib/utils'

interface SocialLinksProps {
  className?: string
}

export function SocialLinks({ className }: SocialLinksProps) {
  const { social } = siteConfig

  const links = [
    { href: social.github, icon: Github, label: 'GitHub' },
    { href: social.twitter, icon: Twitter, label: 'Twitter' },
    { href: social.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: social.email ? `mailto:${social.email}` : undefined, icon: Mail, label: 'Email' },
    { href: social.rss ? '/api/rss' : undefined, icon: Rss, label: 'RSS Feed' },
  ].filter((link) => link.href)

  return (
    <div className={cn('flex items-center gap-4', className)}>
      {links.map((link) => (
        <a
          key={link.label}
          href={link.href}
          target={link.label === 'Email' || link.label === 'RSS Feed' ? undefined : '_blank'}
          rel={link.label === 'Email' || link.label === 'RSS Feed' ? undefined : 'noopener noreferrer'}
          className="text-muted-foreground transition-colors hover:text-foreground"
          aria-label={link.label}
        >
          <link.icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  )
}
