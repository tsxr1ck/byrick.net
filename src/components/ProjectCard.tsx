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
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="group block sparkle-border rounded-2xl p-6 bg-surface shadow-sm transition-all duration-300 hover:shadow-md h-full flex flex-col justify-between cursor-pointer"
    >
      <div className="space-y-5">
        {/* Thumbnail Preview Container */}
        <div className="relative aspect-[16/10] bg-gradient-to-br from-slate-50 to-slate-100 border border-outline-variant/50 rounded-xl flex items-center justify-center overflow-hidden transition-all duration-500 group-hover:from-slate-100 group-hover:to-indigo-50/30">
          {/* Subtle background circles for design depth */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none">
            <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full bg-indigo-200/20 blur-xl" />
            <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-purple-200/20 blur-xl" />
          </div>

          <span className="text-8xl font-black select-none text-slate-200 group-hover:text-indigo-200/50 transition-all duration-500 group-hover:scale-110 tracking-tighter">
            {project.initial}
          </span>
          
          {/* Floating Action Indicator */}
          <div className="absolute top-4 right-4 p-2 rounded-full bg-white/80 backdrop-blur-sm border border-outline-variant/60 shadow-sm opacity-0 translate-y-1 scale-90 group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 transition-all duration-300">
            <ArrowUpRight className="w-4 h-4 text-primary" />
          </div>
        </div>

        {/* Info */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-primary leading-tight tracking-tight group-hover:text-secondary transition-colors duration-200">
              {t(`projects.${project.id}.title`)}
            </h3>
            {project.year && (
              <span className="text-xs font-semibold text-on-surface-dim/80 bg-surface-hover px-2.5 py-1 rounded-md border border-outline-variant/40">
                {project.year}
              </span>
            )}
          </div>
          
          <p className="text-[14px] text-on-surface-dim leading-relaxed font-light line-clamp-2">
            {t(`projects.${project.id}.description`)}
          </p>
        </div>
      </div>

      {/* Tech Stack Chips at bottom */}
      {project.tags && project.tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-5 border-t border-outline-variant/40 mt-5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 rounded-full bg-slate-100/80 text-on-surface-variant border border-outline-variant/30 select-none transition-colors duration-200 group-hover:bg-indigo-50/50 group-hover:text-secondary group-hover:border-secondary/20"
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  )
}
