import {
  Flower2,
  Bug,
  Cpu,
  Leaf,
  Hammer,
  // Add more icons here as needed
  Wrench,
  Home,
  Sun,
  Droplets,
  Zap,
  TreeDeciduous,
  Mountain,
  Camera,
  Book,
  Code,
  Palette,
  Music,
  Heart,
  Star,
  type LucideIcon,
} from 'lucide-react'

/**
 * Map of icon names to Lucide components
 * Add new icons here when you need them in categories
 *
 * Browse all available icons at: https://lucide.dev/icons
 */
const iconMap: Record<string, LucideIcon> = {
  Flower2,
  Bug,
  Cpu,
  Leaf,
  Hammer,
  Wrench,
  Home,
  Sun,
  Droplets,
  Zap,
  TreeDeciduous,
  Mountain,
  Camera,
  Book,
  Code,
  Palette,
  Music,
  Heart,
  Star,
}

interface CategoryIconProps {
  name?: string
  className?: string
}

/**
 * Renders a Lucide icon by name
 * Falls back to null if icon not found
 *
 * Usage: <CategoryIcon name="Flower2" className="h-4 w-4" />
 */
export function CategoryIcon({ name, className = 'h-4 w-4' }: CategoryIconProps) {
  if (!name) return null

  const Icon = iconMap[name]
  if (!Icon) return null

  return <Icon className={className} />
}

/**
 * Get list of available icon names for documentation
 */
export const availableIcons = Object.keys(iconMap)
