import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowUpRight } from 'lucide-react'
import { useViewTransitionNavigate } from '@/hooks/useViewTransitionNavigate'
import type { Project } from '@/types'

interface ProjectCardProps {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  const { t } = useTranslation()
  const { transitionNavigate } = useViewTransitionNavigate()

  return (
    <motion.div
      id={`project-${project.id}`}
      role="link"
      tabIndex={0}
      onClick={() => transitionNavigate(`/project/${project.id}`, 'forward')}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); transitionNavigate(`/project/${project.id}`, 'forward') } }}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.99 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className="group block rounded-2xl p-6 bg-surface border border-border-subtle transition-all duration-300 hover:border-outline-variant hover:shadow-sm h-full flex flex-col justify-between cursor-pointer"
    >
      <div className="space-y-5">
        {/* Thumbnail Preview Container — editorial "plate" treatment */}
        <div className="relative aspect-[16/10] bg-surface-container border border-border-subtle rounded-xl flex items-center justify-center overflow-hidden transition-colors duration-500 group-hover:bg-surface-hover">
          {/* Category kicker */}
          <span className="absolute top-4 left-4 text-[10px] font-semibold tracking-[0.14em] uppercase text-on-surface-variant">
            {project.category}
          </span>

          <span className="font-serif text-8xl select-none text-outline-variant group-hover:text-accent/30 transition-colors duration-500 tracking-tight">
            {project.initial}
          </span>

          {/* Action indicator */}
          <div className="absolute bottom-4 right-4 text-on-surface-variant opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 group-hover:text-accent transition-all duration-300">
            <ArrowUpRight className="w-4 h-4" />
          </div>
        </div>

        {/* Info */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-bold text-primary leading-tight tracking-tight group-hover:text-accent transition-colors duration-200">
              {t(`projects.${project.id}.title`)}
            </h3>
            {project.year && (
              <span className="shrink-0 text-xs font-semibold text-on-surface-dim/80 bg-surface-hover px-2.5 py-1 rounded-md border border-border-subtle">
                {project.year}
              </span>
            )}
          </div>

          <p className="text-[14px] text-on-surface-dim leading-relaxed line-clamp-2">
            {t(`projects.${project.id}.description`)}
          </p>
        </div>
      </div>

      {/* Tech Stack Chips at bottom */}
      {project.tags && project.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-5 border-t border-border-subtle mt-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-surface-hover text-on-surface-variant border border-border-subtle select-none transition-colors duration-200 group-hover:bg-accent-soft group-hover:text-on-accent-soft group-hover:border-accent/20"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  )
}
