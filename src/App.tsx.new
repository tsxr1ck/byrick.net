import { motion } from 'framer-motion'
import { Construction, Sun, Moon } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { useTheme } from '@/hooks/useTheme'

function App() {
  const { i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  
  const toggleLang = () => {
    i18n.changeLanguage(i18n.language?.startsWith('en') ? 'es' : 'en')
  }

  const isEn = i18n.language?.startsWith('en') ?? true

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex flex-col items-center justify-center p-6 text-[var(--color-on-surface)] relative overflow-hidden">
      
      <div className="absolute top-6 right-6 md:right-8 flex items-center gap-2.5 z-50">
        <button
          onClick={toggleLang}
          className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-all duration-200 cursor-pointer select-none border border-[var(--color-outline-variant)] hover:border-[var(--color-primary)] px-2 py-0.5 rounded-md backdrop-blur-sm bg-[var(--color-surface)]/50"
          aria-label="Toggle language"
        >
          {i18n.language?.startsWith('en') ? 'ES' : 'EN'}
        </button>

        <button
          onClick={toggleTheme}
          className="p-1 rounded-md border border-[var(--color-outline-variant)] hover:border-[var(--color-primary)] text-[var(--color-on-surface-variant)] hover:text-[var(--color-primary)] transition-all duration-200 cursor-pointer select-none backdrop-blur-sm bg-[var(--color-surface)]/50"
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        </button>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
        className="relative z-10 max-w-md w-full bg-[var(--color-surface)] border border-[var(--color-border-subtle)] rounded-[var(--radius-xl)] p-8 shadow-sm flex flex-col items-center text-center backdrop-blur-sm"
      >
        <div className="w-16 h-16 bg-[var(--color-secondary-container)] text-[var(--color-secondary)] rounded-[var(--radius-full)] flex items-center justify-center mb-6">
          <Construction size={32} strokeWidth={1.5} />
        </div>
        
        <h1 className="text-2xl md:text-3xl font-semibold mb-3 tracking-tight">{isEn ? 'Under Construction' : 'En Construcción'}</h1>
        <p className="text-[var(--color-on-surface-dim)] mb-8 leading-relaxed">
          {isEn ? 'This experience is currently being crafted. Check back soon for something special.' : 'Esta experiencia se está creando actualmente. Vuelve pronto para ver algo especial.'}
        </p>

        <a 
          href="https://github.com/tsxr1ck" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[var(--color-primary)] text-[var(--color-inverse-on-surface)] px-6 py-3 rounded-[var(--radius-full)] font-medium hover:opacity-90 transition-opacity focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-secondary)]"
        >
          <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="currentColor">
            <title>GitHub</title>
            <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
          </svg>
          <span>{isEn ? 'Follow @tsxr1ck' : 'Seguir a @tsxr1ck'}</span>
        </a>
      </motion.div>
      
      {/* Ambient background decoration */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        <div className="absolute top-[20%] left-[20%] w-[500px] h-[500px] bg-[var(--color-accent)] opacity-[0.05] rounded-full blur-[100px] mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute bottom-[20%] right-[20%] w-[600px] h-[600px] bg-[var(--color-secondary)] opacity-[0.04] rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen animate-pulse" style={{ animationDuration: '10s' }} />
      </div>
    </div>
  )
}

export default App
