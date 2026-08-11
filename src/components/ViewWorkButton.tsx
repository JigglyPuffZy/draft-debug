import type { ReactNode } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../lib/utils'
import { IconArrowRight } from './Icons'

type ViewWorkButtonProps = {
  children?: ReactNode
  className?: string
  href?: string
  onClick?: () => void
}

export default function ViewWorkButton({
  children = 'View Our Work',
  className = '',
  href = '#portfolio',
  onClick,
}: ViewWorkButtonProps) {
  return (
    <motion.a
      href={href}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ y: 0, scale: 0.98 }}
      transition={{ type: 'spring', stiffness: 420, damping: 26 }}
      className={cn(
        'group relative inline-flex w-full items-center justify-center overflow-hidden rounded-md border border-border bg-elevated px-7 py-3.5 shadow-sm sm:w-auto',
        'transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-md hover:shadow-accent/10',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="absolute bottom-3 left-0 top-3 w-0.5 scale-y-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-y-100"
      />

      <span
        aria-hidden="true"
        className="absolute inset-0 bg-accent-muted/0 transition-colors duration-300 group-hover:bg-accent-muted/50"
      />

      <span className="relative z-10 flex items-center gap-3 sm:gap-4">
        <span className="text-sm font-medium tracking-wide text-foreground transition-all duration-300 group-hover:tracking-wider sm:text-base">
          {children}
        </span>

        <span className="relative flex h-5 w-7 items-center overflow-hidden">
          <IconArrowRight className="h-4 w-4 text-accent transition-transform duration-300 group-hover:translate-x-2" />
          <IconArrowRight
            aria-hidden="true"
            className="absolute -left-4 h-4 w-4 text-accent/40 transition-all duration-300 group-hover:left-0 group-hover:opacity-0"
          />
        </span>
      </span>

      <span
        aria-hidden="true"
        className="absolute bottom-0 left-7 right-7 h-px origin-left scale-x-0 bg-accent/60 transition-transform duration-400 group-hover:scale-x-100"
      />
    </motion.a>
  )
}
