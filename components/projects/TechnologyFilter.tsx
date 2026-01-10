'use client'

import { cn } from '@/lib/utils'
import type { ProjectMeta } from '@/types'

interface TechnologyFilterProps {
  projects: ProjectMeta[]
  activeTechnologies: string[]
  onTechnologiesChange: (technologies: string[]) => void
}

export function TechnologyFilter({
  projects,
  activeTechnologies,
  onTechnologiesChange,
}: TechnologyFilterProps) {
  // Get unique technologies from all projects
  const allTechnologies = Array.from(
    new Set(projects.flatMap((project) => project.technologies))
  ).sort()

  if (allTechnologies.length === 0) {
    return null
  }

  const toggleTechnology = (tech: string) => {
    if (activeTechnologies.includes(tech)) {
      onTechnologiesChange(activeTechnologies.filter((t) => t !== tech))
    } else {
      onTechnologiesChange([...activeTechnologies, tech])
    }
  }

  const clearTechnologies = () => onTechnologiesChange([])

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">Filter by technology:</span>
        {activeTechnologies.length > 0 && (
          <button
            onClick={clearTechnologies}
            className="text-xs text-muted-foreground hover:text-foreground"
          >
            Clear all
          </button>
        )}
      </div>
      <div className="flex flex-wrap gap-1.5">
        {allTechnologies.map((tech) => (
          <button
            key={tech}
            onClick={() => toggleTechnology(tech)}
            className={cn(
              'rounded-full px-3 py-1 text-xs font-medium transition-colors',
              activeTechnologies.includes(tech)
                ? 'bg-primary text-primary-foreground'
                : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
            )}
          >
            {tech}
          </button>
        ))}
      </div>
    </div>
  )
}
