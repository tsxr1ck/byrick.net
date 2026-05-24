import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { MapPin, Briefcase, Award, ShieldCheck, Cpu, Code } from 'lucide-react'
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
    <Cpu className="w-5 h-5 text-secondary" />,
    <Code className="w-5 h-5 text-accent" />,
    <ShieldCheck className="w-5 h-5 text-green-600" />,
    <Award className="w-5 h-5 text-indigo-600" />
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
        {/* Banner Card */}
        <motion.div 
          variants={itemVariants}
          className="relative aspect-[21/9] rounded-2xl bg-gradient-to-tr from-slate-100 to-slate-200 border border-outline-variant/60 overflow-hidden flex items-center justify-center p-8 shadow-sm"
        >
          {/* Decorative geometric details */}
          <div className="absolute inset-0 opacity-40 pointer-events-none">
            <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-indigo-200 blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-purple-200 blur-2xl" />
          </div>

          <div className="text-center space-y-2 z-10">
            <span className="text-3xl md:text-5xl font-black tracking-tight text-primary uppercase select-none opacity-85">
              byrick
            </span>
            <p className="text-xs font-semibold tracking-widest text-on-surface-variant uppercase">
              {t('profile.title')}
            </p>
          </div>
        </motion.div>

        {/* Profile Card & Bio Column */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start">
          {/* Quick info Sidebar Card */}
          <motion.div 
            variants={itemVariants}
            className="md:col-span-1 p-6 rounded-2xl sparkle-border bg-surface shadow-sm space-y-6"
          >
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-primary">{PROFILE.name}</h3>
              <p className="text-[14px] text-on-surface-variant font-medium">{PROFILE.title}</p>
            </div>
            
            <div className="border-t border-outline-variant/60 pt-4 space-y-3 text-[13px] font-medium text-on-surface-dim">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-4 h-4 text-on-surface-variant" />
                <span>{PROFILE.organization}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-on-surface-variant" />
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="border-t border-outline-variant/60 pt-4 space-y-2">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-on-surface-variant">Core Stack</p>
              <div className="flex flex-wrap gap-1.5">
                {PROFILE.stack.slice(0, 5).map((tech) => (
                  <span key={tech} className="text-[11px] font-medium px-2 py-0.5 bg-slate-100 rounded-md text-primary border border-outline-variant/40">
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
              <h1 className="text-3xl font-bold tracking-tight text-primary">
                {t('about.title')}
              </h1>
              <p className="text-base text-on-surface-dim leading-relaxed font-light">
                {t('about.subtitle')}
              </p>
            </motion.div>

            {/* Philosophy */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-xl font-semibold tracking-tight text-primary border-b border-outline-variant/50 pb-2">
                {t('about.philosophy_title')}
              </h2>
              <div className="space-y-4 text-[15px] text-on-surface-dim leading-relaxed font-light">
                <p>{t('about.philosophy_p1')}</p>
                <p>{t('about.philosophy_p2')}</p>
              </div>
            </motion.div>

            {/* Background */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h2 className="text-xl font-semibold tracking-tight text-primary border-b border-outline-variant/50 pb-2">
                {t('about.background_title')}
              </h2>
              <div className="space-y-4 text-[15px] text-on-surface-dim leading-relaxed font-light">
                <p>{t('about.background_p1')}</p>
                <p>{t('about.background_p2')}</p>
              </div>
            </motion.div>

            {/* Capabilities - Bento style grid blocks */}
            <motion.div variants={itemVariants} className="space-y-6">
              <h2 className="text-xl font-semibold tracking-tight text-primary border-b border-outline-variant/50 pb-2">
                {t('about.capabilities_title')}
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {capabilities.map(({ title, icon }) => (
                  <div 
                    key={title} 
                    className="p-4 rounded-xl border border-outline-variant bg-surface-container flex items-center gap-4 transition-all duration-300 hover:border-secondary/35 hover:bg-surface shadow-sm"
                  >
                    <div className="p-2 rounded-lg bg-surface border border-outline-variant/60 shadow-sm shrink-0">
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
