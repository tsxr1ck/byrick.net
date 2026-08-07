import { useLocation } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { useViewTransitionNavigate } from '@/hooks/useViewTransitionNavigate'

export function Header() {
  const location = useLocation()
  const { t, i18n } = useTranslation()
  const { theme, toggleTheme } = useTheme()
  const { transitionNavigate } = useViewTransitionNavigate()

  const navItems = [
    { to: '/', label: t('nav.work') },
    { to: '/about', label: t('nav.about') },
  ]

  const toggleLang = () => {
    i18n.changeLanguage(i18n.language === 'en' ? 'es' : 'en')
  }

  return (
    <header id="site-header" className="sticky top-0 z-40 bg-bg/80 backdrop-blur-md border-b border-outline-variant transition-all duration-300">
      <div className="max-w-[1024px] mx-auto flex items-center justify-between h-14 px-8">
        <button onClick={() => transitionNavigate('/', 'backward')} id="logo" className="font-serif italic text-[19px] text-primary tracking-tight select-none transition-opacity duration-200 hover:opacity-60 cursor-pointer">
          byrick
        </button>

        <nav className="flex items-center gap-6" aria-label="Main navigation">
          <div className="flex items-center gap-6">
            {navItems.map(({ to, label }) => {
              const isActive = location.pathname === to || (to === '/' && location.pathname.startsWith('/project'))
              return (
                <button
                  key={to}
                  onClick={() => transitionNavigate(to, 'forward')}
                  className={`text-[14px] font-medium transition-all duration-200 hover:text-primary relative py-1 cursor-pointer ${isActive ? 'text-primary' : 'text-on-surface-variant'}`}
                >
                  {label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-primary rounded-full" />
                  )}
                </button>
              )
            })}
          </div>

          <div className="flex items-center gap-2.5 border-l border-outline-variant/65 pl-4">
            <button
              onClick={toggleLang}
              className="text-[11px] font-semibold tracking-[0.08em] uppercase text-on-surface-variant hover:text-primary transition-all duration-200 cursor-pointer select-none border border-outline-variant hover:border-primary px-2 py-0.5 rounded-md"
              aria-label="Toggle language"
            >
              {i18n.language === 'en' ? 'ES' : 'EN'}
            </button>

            <button
              onClick={toggleTheme}
              className="p-1 rounded-md border border-outline-variant hover:border-primary text-on-surface-variant hover:text-primary transition-all duration-200 cursor-pointer select-none"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
            </button>
          </div>
        </nav>
      </div>
    </header>
  )
}
