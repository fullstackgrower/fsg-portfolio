'use client'

import { useState, useCallback } from 'react'
import { Header } from './Header'
import { Footer } from './Footer'
import { MobileMenu } from './MobileMenu'
import { SearchProvider } from '@/components/search'
import type { SearchResult } from '@/lib/search'

interface LayoutWrapperProps {
  children: React.ReactNode
  searchIndex: SearchResult[]
}

export function LayoutWrapper({ children, searchIndex }: LayoutWrapperProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const openMobileMenu = useCallback(() => setIsMobileMenuOpen(true), [])
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), [])

  return (
    <SearchProvider searchIndex={searchIndex}>
      <div className="relative flex min-h-screen flex-col">
        <Header onMenuClick={openMobileMenu} />
        <main className="flex-1">{children}</main>
        <Footer />
        <MobileMenu isOpen={isMobileMenuOpen} onClose={closeMobileMenu} />
      </div>
    </SearchProvider>
  )
}
