import { categories } from '@/data/projects'
import type { Category } from '@/types'

interface FilterChipsProps {
  active: Category
  onChange: (category: Category) => void
}

export function FilterChips({ active, onChange }: FilterChipsProps) {
  return (
    <div
      id="filter-chips"
      className="flex flex-wrap gap-2"
      role="tablist"
      aria-label="Filter projects by category"
    >
      {categories.map((cat) => {
        const isActive = active === cat
        return (
          <button
            key={cat}
            id={`filter-${cat.toLowerCase()}`}
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(cat as Category)}
            className={`
              inline-flex items-center justify-center
              px-4 py-2 text-xs font-medium tracking-wide
              rounded-full
              min-h-[44px] min-w-[44px]
              transition-all duration-200
              cursor-pointer select-none
              ${isActive
                ? 'bg-primary text-bg shadow-sm'
                : 'bg-surface text-on-surface-dim hover:bg-surface-hover hover:text-primary'
              }
            `}
          >
            {cat}
          </button>
        )
      })}
    </div>
  )
}
