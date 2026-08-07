import { useState } from 'react'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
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
      staggerChildren: 0.1,
      delayChildren: 0.05
    }
  }
}

const heroItemVariants = {
  hidden: { opacity: 0, y: 14 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring' as const,
      stiffness: 90,
      damping: 18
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
        className="mb-20 md:mb-28 pt-6 space-y-8"
      >
        {/* Eyebrow */}
        <motion.div variants={heroItemVariants} className="flex items-center gap-3 text-[11px] font-semibold tracking-[0.14em] uppercase text-on-surface-variant">
          <span>{PROFILE.organization}</span>
          <span className="w-8 h-px bg-outline-variant" aria-hidden="true" />
          <span>{PROFILE.location}</span>
        </motion.div>

        {/* Heading */}
        <motion.h1
          variants={heroItemVariants}
          className="font-serif text-[2.75rem] md:text-6xl lg:text-[4.25rem] font-medium tracking-tight leading-[1.05] text-primary"
        >
          {PROFILE.name}
          <span className="block italic text-on-surface-dim font-normal text-[0.5em] mt-3">
            {t('profile.title')}
          </span>
        </motion.h1>

        {/* Biography */}
        <motion.p
          variants={heroItemVariants}
          className="text-[17px] md:text-lg text-on-surface-dim leading-[1.65] max-w-xl"
        >
          {t('profile.bio')}
        </motion.p>

        {/* Technology Stack */}
        <motion.div variants={heroItemVariants} className="space-y-3 pt-2">
          <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-on-surface-variant">
            {t('home.stack')}
          </p>
          <div className="flex flex-wrap gap-2">
            {PROFILE.stack.map((tech) => (
              <span
                key={tech}
                className="text-[13px] font-medium px-3.5 py-1.5 rounded-full border border-outline-variant bg-surface text-on-surface-dim cursor-default select-none transition-colors duration-200 hover:border-accent/50 hover:text-primary"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </motion.div>

      {/* Main Work Showcase */}
      <section id="work" className="space-y-10 scroll-mt-20">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-outline-variant/60 pb-6">
          <h2 className="font-serif text-3xl font-medium tracking-tight text-primary">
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
