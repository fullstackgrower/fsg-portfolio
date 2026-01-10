import Link from 'next/link'
import { Leaf } from 'lucide-react'
import { siteConfig } from '@/lib/config'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
      <Leaf className="h-6 w-6 text-primary" />
      <span className="font-semibold text-lg">{siteConfig.name}</span>
    </Link>
  )
}
