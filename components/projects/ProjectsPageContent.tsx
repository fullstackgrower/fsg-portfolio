'use client'

import { useState } from 'react'
import type { ProjectMeta } from '@/types'
import { CategoryFilter } from '@/components/articles/CategoryFilter'
import { ProjectList } from './ProjectList'
import { StatusFilter } from './StatusFilter'
import { TechnologyFilter } from './TechnologyFilter'

type ProjectStatus = 'completed' | 'in-progress' | 'planned'

interface ProjectsPageContentProps {
  projects: ProjectMeta[]
}

export function ProjectsPageContent({ projects }: ProjectsPageContentProps) {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)
  const [activeStatus, setActiveStatus] = useState<ProjectStatus | null>(null)
  const [activeTechnologies, setActiveTechnologies] = useState<string[]>([])

  const filteredProjects = projects.filter((project) => {
    // Filter by category
    if (activeCategory && project.category !== activeCategory) {
      return false
    }
    // Filter by status
    if (activeStatus && project.status !== activeStatus) {
      return false
    }
    // Filter by technologies (project must have ALL selected technologies)
    if (
      activeTechnologies.length > 0 &&
      !activeTechnologies.every((tech) => project.technologies.includes(tech))
    ) {
      return false
    }
    return true
  })

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <CategoryFilter activeCategory={activeCategory} onCategoryChange={setActiveCategory} />
        <StatusFilter activeStatus={activeStatus} onStatusChange={setActiveStatus} />
        <TechnologyFilter
          projects={projects}
          activeTechnologies={activeTechnologies}
          onTechnologiesChange={setActiveTechnologies}
        />
      </div>
      <ProjectList projects={filteredProjects} />
    </div>
  )
}
