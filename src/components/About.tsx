import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

export function About() {
  return (
    <motion.section
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="scroll-mt-24 py-16 mt-10 border-t border-border-subtle"
    >
      <h2 className="text-[17px] font-semibold text-primary mb-4 tracking-tight">
        About
      </h2>

      <div className="max-w-lg space-y-4">
        <p className="text-[14px] text-on-surface-dim leading-relaxed">
          I'm Rick — a developer who enjoys building things that are
          simple, intentional, and well-crafted. I care about clean code,
          thoughtful interfaces, and shipping work that matters.
        </p>

        <p className="text-[14px] text-on-surface-dim leading-relaxed">
          Currently exploring the intersection of AI tooling, mobile
          automation, and minimal design systems.
        </p>

        <div className="flex items-center gap-6 pt-2">
          <a
            href="https://github.com/tsxr1ck"
            target="_blank"
            rel="noopener noreferrer"
            id="about-github"
            className="
              inline-flex items-center gap-1
              text-[13px] font-medium text-accent
              transition-colors duration-200
              hover:text-primary
            "
          >
            GitHub
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </motion.section>
  )
}
