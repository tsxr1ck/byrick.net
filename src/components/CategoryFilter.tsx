import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import type { Category } from '@/types'

const filterKeys: Record<string, string> = {
  All: 'filter.all',
  Web: 'filter.web',
  Mobile: 'filter.mobile',
  Design: 'filter.design',
  Backend: 'filter.backend',
  Desktop: 'filter.desktop',
}

interface CategoryFilterProps {
  categories: readonly string[]
  active: Category
  onChange: (category: Category) => void
}

export function CategoryFilter({ categories, active, onChange }: CategoryFilterProps) {
  const { t } = useTranslation()

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
      className="flex flex-wrap gap-2.5"
      role="tablist"
      aria-label="Filter projects by category"
    >
      {categories.map((cat) => {
        const isActive = active === cat
        return (
          <button
            key={cat}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat as Category)}
            className={`inline-flex items-center justify-center px-5 py-2 text-[14px] font-medium rounded-lg min-h-[44px] transition-all duration-200 cursor-pointer select-none ${isActive ? 'bg-primary text-inverse-on-surface' : 'bg-transparent text-on-surface-variant border border-outline-variant hover:bg-surface hover:text-primary'}`}
          >
            {t(filterKeys[cat] || cat)}
          </button>
        )
      })}
    </motion.div>
  )
}
