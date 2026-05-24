import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ProjectCard } from '@/components/ProjectCard'
import type { Project } from '@/types'

interface ProjectGridProps {
  projects: Project[]
}

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06
    }
  }
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const { t } = useTranslation()

  if (projects.length === 0) {
    return (
      <motion.div
        key="empty-state"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0 }}
        className="py-16 text-center text-on-surface-dim font-medium text-[15px]"
      >
        {t('filter.empty')}
      </motion.div>
    )
  }

  return (
    <div className="relative min-h-[300px]">
      <AnimatePresence mode="popLayout">
        <motion.div
          key="grid"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          exit="hidden"
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {projects.map((project) => {
            // ClinicsApp and Clipify ASMR are showcased as large columns in our bento grid
            const isLarge = project.id === 'clinicsapp' || project.id === 'clipify-asmr'
            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{
                  layout: { type: 'spring', stiffness: 200, damping: 25 },
                  opacity: { duration: 0.3 },
                  y: { duration: 0.3 }
                }}
                className={isLarge ? 'md:col-span-2' : 'md:col-span-1'}
              >
                <ProjectCard project={project} />
              </motion.div>
            )
          })}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
