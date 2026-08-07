import { useParams, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { ArrowLeft, Check, ArrowUpRight } from 'lucide-react'
import { useViewTransitionNavigate } from '@/hooks/useViewTransitionNavigate'
import { projects } from '@/data/projects'
import { Footer } from '@/components/Footer'

const containerVariants = {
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

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>()
  const { t } = useTranslation()
  const { goBack } = useViewTransitionNavigate()
  const project = projects.find(p => p.id === id)

  if (!project) return <Navigate to="/" replace />

  const features = t(`projects.${project.id}.features`, { returnObjects: true }) as string[]

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12"
    >
      {/* Navigation Header */}
      <div className="flex items-center justify-between">
        <button 
          onClick={goBack}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-on-surface-variant transition-colors duration-200 hover:text-primary cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          {t('detail.back')}
        </button>
      </div>

      {/* Hero Header Section */}
      <div className="space-y-4 max-w-3xl">
        <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-primary leading-tight">
          {t(`projects.${project.id}.title`)}
        </h1>
        <p className="text-[17px] text-on-surface-dim leading-relaxed font-light">
          {t(`projects.${project.id}.description`)}
        </p>
      </div>

      {/* Project Banner — editorial plate treatment */}
      <div className="relative aspect-[16/9] md:aspect-[21/9] rounded-2xl bg-surface-container border border-border-subtle overflow-hidden flex items-center justify-center p-8">
        <span className="absolute top-6 left-6 md:top-8 md:left-8 text-[11px] font-semibold tracking-[0.14em] uppercase text-on-surface-variant">
          {project.category}
        </span>
        <span className="font-serif text-8xl md:text-9xl select-none text-outline-variant tracking-tight">
          {project.initial}
        </span>
      </div>

      {/* Content Layout Grid */}
      <div className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-12 md:gap-16 pt-4">
        {/* Left Column: Body Text & Features */}
        <div className="space-y-12">
          {/* Overview */}
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-primary tracking-tight">
              {t('detail.overview')}
            </h2>
            <p className="text-[15px] text-on-surface-dim leading-relaxed font-light">
              {t(`projects.${project.id}.body`)}
            </p>
          </div>

          {/* Features */}
          {Array.isArray(features) && features.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-bold text-primary tracking-tight">
                {t('detail.features')}
              </h2>
              <ul className="grid grid-cols-1 gap-3.5">
                {features.map((feature) => (
                  <li 
                    key={feature} 
                    className="flex items-start gap-3 p-3.5 rounded-xl border border-outline-variant/60 bg-surface shadow-sm text-[14px] text-on-surface-dim leading-relaxed font-light"
                  >
                    <div className="p-1 rounded-md bg-accent-soft border border-border-subtle text-on-accent-soft shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                    </div>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Right Column: Project Sidebar Details */}
        <div className="space-y-8">
          {/* External Call To Action */}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 w-full py-3 px-4 bg-primary text-inverse-on-surface rounded-xl font-semibold text-sm transition-all duration-300 hover:opacity-90 shadow-sm hover:shadow-md cursor-pointer select-none"
            >
              {t('detail.visit')}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}

          {/* Metadata Card */}
          <div className="p-6 rounded-2xl border border-border-subtle bg-surface space-y-6">
            <h3 className="text-[11px] font-semibold tracking-wider uppercase text-on-surface-variant">
              {t('detail.metadata')}
            </h3>
            
            <div className="space-y-4 text-[13px] font-medium">
              {project.year && (
                <div className="flex items-center justify-between border-b border-outline-variant/50 pb-2">
                  <span className="text-on-surface-dim">{t('detail.year')}</span>
                  <span className="text-primary font-semibold">{project.year}</span>
                </div>
              )}
              <div className="flex items-center justify-between border-b border-outline-variant/50 pb-2">
                <span className="text-on-surface-dim">{t('detail.category')}</span>
                <span className="text-primary font-semibold">{project.category}</span>
              </div>
            </div>
          </div>

          {/* Technology Stack Sidebar Card */}
          {project.stack && project.stack.length > 0 && (
            <div className="p-6 rounded-2xl border border-outline-variant bg-surface-container shadow-sm space-y-4">
              <h3 className="text-[11px] font-semibold tracking-wider uppercase text-on-surface-variant">
                {t('detail.stack')}
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span 
                    key={tech} 
                    className="text-[12px] font-medium text-on-surface-variant bg-surface border border-outline-variant/70 px-2.5 py-1 rounded-lg"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </motion.div>
  )
}
