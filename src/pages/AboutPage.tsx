import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { MapPin, Briefcase, Layers, MonitorSmartphone, Wand2, PenTool } from 'lucide-react'
import { PROFILE } from '@/data/profile'
import { Footer } from '@/components/Footer'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1
    }
  }
}

const itemVariants = {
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

export default function AboutPage() {
  const { t } = useTranslation()

  const capabilityIcons = [
    <Layers className="w-5 h-5" />,
    <MonitorSmartphone className="w-5 h-5" />,
    <Wand2 className="w-5 h-5" />,
    <PenTool className="w-5 h-5" />
  ]

  const capabilities = [
    { title: t('about.cap_1'), icon: capabilityIcons[0] },
    { title: t('about.cap_2'), icon: capabilityIcons[1] },
    { title: t('about.cap_3'), icon: capabilityIcons[2] },
    { title: t('about.cap_4'), icon: capabilityIcons[3] }
  ]

  return (
    <>
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="space-y-16"
      >
        {/* Banner — editorial masthead, no photography or gradients */}
        <motion.div
          variants={itemVariants}
          className="relative rounded-2xl bg-surface-container border border-border-subtle overflow-hidden flex flex-col items-center justify-center py-16 md:py-20 px-8"
        >
          <span className="w-12 h-px bg-accent/50 mb-6" aria-hidden="true" />
          <span className="font-serif italic text-4xl md:text-6xl tracking-tight text-primary select-none text-center">
            {PROFILE.name}
          </span>
          <p className="mt-4 text-[11px] font-semibold tracking-[0.14em] text-on-surface-variant uppercase">
            {t('profile.title')}
          </p>
          <span className="w-12 h-px bg-accent/50 mt-6" aria-hidden="true" />
        </motion.div>

        {/* Profile Card & Bio Column */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Quick info Sidebar Card */}
          <motion.div
            variants={itemVariants}
            className="md:col-span-1 p-6 rounded-2xl border border-border-subtle bg-surface space-y-6"
          >
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-primary">{PROFILE.name}</h3>
              <p className="text-[14px] text-on-surface-variant font-medium">{PROFILE.title}</p>
            </div>

            <div className="border-t border-border-subtle pt-4 space-y-3 text-[13px] font-medium text-on-surface-dim">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-on-surface-variant" />
                <span>{PROFILE.organization}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-on-surface-variant" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="border-t border-border-subtle pt-4 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">Core Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {PROFILE.stack.slice(0, 5).map((tech) => (
                  <span key={tech} className="text-[11px] font-medium px-2 py-0.5 bg-surface-hover rounded-md text-primary border border-border-subtle">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Detailed editorial sections */}
          <div className="md:col-span-2 space-y-12">
            {/* Title / Subtitle */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="font-serif text-4xl font-medium tracking-tight text-primary">
                {t('about.title')}
              </h1>
              <p className="text-base text-on-surface-dim leading-relaxed">
                {t('about.subtitle')}
              </p>
            </motion.div>

            {/* Philosophy */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-xl font-semibold tracking-tight text-primary border-b border-border-subtle pb-2">
                {t('about.philosophy_title')}
              </h2>
              <div className="space-y-4 text-[15px] text-on-surface-dim leading-relaxed">
                <p>{t('about.philosophy_p1')}</p>
                <p>{t('about.philosophy_p2')}</p>
              </div>
            </motion.div>

            {/* Background */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-xl font-semibold tracking-tight text-primary border-b border-border-subtle pb-2">
                {t('about.background_title')}
              </h2>
              <div className="space-y-4 text-[15px] text-on-surface-dim leading-relaxed">
                <p>{t('about.background_p1')}</p>
                <p>{t('about.background_p2')}</p>
              </div>
            </motion.div>

            {/* Capabilities */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h2 className="text-xl font-semibold tracking-tight text-primary border-b border-border-subtle pb-2">
                {t('about.capabilities_title')}
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {capabilities.map(({ title, icon }) => (
                  <div
                    key={title}
                    className="p-4 rounded-xl border border-border-subtle bg-surface-container flex items-center gap-4 transition-colors duration-300 hover:border-accent/30 hover:bg-surface"
                  >
                    <div className="p-2 rounded-lg bg-surface border border-border-subtle text-accent shrink-0">
                      {icon}
                    </div>
                    <span className="text-[14px] font-semibold text-primary">
                      {title}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      <Footer />
    </>
  )
}
