import { useTranslation } from 'react-i18next'

export function Footer() {
  const { t } = useTranslation()

  return (
    <footer id="site-footer" className="border-t border-outline-variant mt-24 pt-8 pb-12">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 text-[11px] font-semibold tracking-[0.1em] uppercase text-on-surface-variant">
        <span className="font-bold text-primary tracking-tight text-[15px] normal-case">byrick</span>

        <nav className="flex items-center gap-6" aria-label="Footer links">
          <a href="mailto:hello@byrick.net" className="transition-colors duration-200 hover:text-primary">{t('footer.contact')}</a>
          <a href="mailto:hello@byrick.net" className="transition-colors duration-200 hover:text-primary">{t('footer.email')}</a>
          <a href="https://github.com/tsxr1ck" target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-primary">GitHub</a>
        </nav>

        <span className="font-normal text-on-surface-dim">{t('footer.copyright', { year: new Date().getFullYear() })}</span>
      </div>
    </footer>
  )
}
