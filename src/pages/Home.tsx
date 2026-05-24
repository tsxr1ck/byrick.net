import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { MapPin, Briefcase, Sparkles } from 'lucide-react'
import { PROFILE } from '@/data/profile'
import { projects, categories } from '@/data/projects'
import { CategoryFilter } from '@/components/CategoryFilter'
import { ProjectGrid } from '@/components/ProjectGrid'
import { Footer } from '@/components/Footer'
import type { Category } from '@/types'

const heroContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1
    }
  }
}

const heroItemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 80,
      damping: 15
    }
  }
}

const tagVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 100,
      damping: 12
    }
  }
}

export default function Home() {
  const { t } = useTranslation()
  const [activeCategory, setActiveCategory] = useState<Category>('All')

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(project => project.category === activeCategory)

  return (
    <>
      {/* Hero Section */}
      <motion.div
        variants={heroContainerVariants}
        initial="hidden"
        animate="visible"
        className="mb-20 md:mb-28 pt-8 space-y-8"
      >
        {/* Organization / Status Chip */}
        <motion.div variants={heroItemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-hover border border-outline-variant/60 shadow-sm text-xs font-semibold text-primary select-none">
          <Sparkles className="w-3.5 h-3.5 text-secondary animate-pulse" />
          <span>{PROFILE.organization}</span>
        </motion.div>

        {/* Heading */}
        <motion.div variants={heroItemVariants} className="space-y-4">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.08] text-primary">
            {t('profile.title')}
          </h1>
          
          {/* Metadata Row */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] font-medium text-on-surface-dim">
            <div className="flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-on-surface-variant" />
              <span>{PROFILE.organization}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 text-on-surface-variant" />
              <span>{PROFILE.location}</span>
            </div>
          </div>
        </motion.div>

        {/* Biography */}
        <motion.p 
          variants={heroItemVariants} 
          className="text-lg md:text-xl text-on-surface-dim leading-[1.6] max-w-2xl font-light"
        >
          {t('profile.bio')}
        </motion.p>

        {/* Technology Stack Chips */}
        <motion.div 
          variants={heroItemVariants} 
          className="space-y-3"
        >
          <p className="text-xs font-semibold tracking-wider uppercase text-on-surface-variant">Core Stack</p>
          <div className="flex flex-wrap gap-2">
            {PROFILE.stack.map((tech) => (
              <motion.span
                key={tech}
                variants={tagVariants}
                whileHover={{ y: -2, scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className="sparkle-border text-[13px] font-medium px-4 py-2 rounded-xl cursor-default select-none shadow-sm transition-all duration-300 hover:text-primary hover:border-transparent"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Main Work Showcase */}
      <section id="work" className="space-y-10 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-outline-variant/60 pb-6">
          <h2 className="text-2xl font-bold tracking-tight text-primary flex items-center gap-2">
            {t('home.title')}
          </h2>
          
          <CategoryFilter
            categories={categories}
            active={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        <ProjectGrid projects={filteredProjects} />
      </section>

      <Footer />
    </>
  )
}
