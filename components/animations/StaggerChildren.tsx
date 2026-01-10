'use client'

import { Children, isValidElement, useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

interface StaggerChildrenProps {
  children: React.ReactNode
  className?: string
  staggerDelay?: number
  duration?: number
  direction?: 'up' | 'down' | 'left' | 'right' | 'none'
  threshold?: number
}

export function StaggerChildren({
  children,
  className,
  staggerDelay = 100,
  duration = 500,
  direction = 'up',
  threshold = 0.1,
}: StaggerChildrenProps) {
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.unobserve(element)
        }
      },
      { threshold }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [threshold])

  const directionStyles = {
    up: 'translate-y-6',
    down: '-translate-y-6',
    left: 'translate-x-6',
    right: '-translate-x-6',
    none: '',
  }

  return (
    <div ref={ref} className={className}>
      {Children.map(children, (child, index) => {
        if (!isValidElement(child)) return child

        return (
          <div
            className={cn(
              'transition-all bg-transparent',
              isVisible ? 'opacity-100 translate-x-0 translate-y-0' : `opacity-0 ${directionStyles[direction]}`
            )}
            style={{
              transitionDuration: `${duration}ms`,
              transitionDelay: isVisible ? `${index * staggerDelay}ms` : '0ms',
            }}
          >
            {child}
          </div>
        )
      })}
    </div>
  )
}
