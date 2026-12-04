import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1] as const

/**
 * Section heading in the same editorial language as the hero:
 * an index rail ("(03) — Work"), a big tight headline whose words
 * rise out of masks when scrolled into view, and an optional lead.
 *
 * `title` is plain text; `highlight` (optional) is rendered on its own
 * line in the accent gradient, like "Debug the details." in the hero.
 */
export default function EditorialHeader({
  index,
  label,
  title,
  highlight,
  description,
  aside,
  id,
  align = 'left',
  inverse = false,
  className = '',
}: {
  index: string
  label: string
  title: string
  highlight?: string
  description?: ReactNode
  /** Right-hand slot on the rail (e.g. a count or a link). */
  aside?: ReactNode
  id?: string
  align?: 'left' | 'center'
  inverse?: boolean
  className?: string
}) {
  const reduced = useReducedMotion()
  const centered = align === 'center'

  const words = (text: string, offset: number, wordClass = '') =>
    text.split(' ').map((word, i) => (
      <span
        key={`${word}-${i}`}
        className="-mb-[0.2em] inline-block overflow-hidden pt-[0.04em] pb-[0.2em] align-bottom"
      >
        <motion.span
          className={`inline-block ${wordClass}`}
          initial={reduced ? false : { y: '110%', rotate: 3 }}
          whileInView={{ y: '0%', rotate: 0 }}
          viewport={{ once: true, margin: '-10% 0px' }}
          transition={{ duration: 0.85, ease, delay: (offset + i) * 0.06 }}
        >
          {word}
        </motion.span>
        {' '}
      </span>
    ))

  const titleWords = title.split(' ').length

  return (
    <header
      data-index={index}
      className={`relative isolate ${centered ? 'text-center' : ''} ${className}`}
    >
      <motion.div
        className={`relative flex items-center gap-3 pb-3 ${
          centered ? 'justify-center' : 'justify-between'
        }`}
        initial={reduced ? false : { opacity: 0, y: -6 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease }}
      >
        <span
          className={`absolute inset-x-0 bottom-0 h-px ${
            inverse ? 'bg-inverse-foreground/15' : 'bg-border/80'
          }`}
          aria-hidden="true"
        />
        <motion.span
          className={`absolute bottom-0 left-0 h-px w-full origin-left bg-gradient-to-r ${
            inverse ? 'from-accent-light' : 'from-accent'
          } to-transparent`}
          initial={reduced ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease, delay: 0.15 }}
          aria-hidden="true"
        />
        <span
          className={`type-label text-[11px] ${
            inverse ? 'text-inverse-foreground/60' : ''
          }`}
        >
          <span
            className={`mr-2 inline-block h-1.5 w-1.5 -translate-y-px rounded-full align-middle ${
              inverse ? 'bg-accent-light' : 'bg-accent'
            }`}
            aria-hidden="true"
          />
          {label}
        </span>
        {!centered && aside}
      </motion.div>

      <h2
        id={id}
        className={`mt-6 text-[clamp(2rem,5vw,4rem)] leading-[1] font-semibold tracking-[-0.035em] sm:mt-8 ${
          inverse ? 'text-inverse-foreground' : 'text-foreground'
        }`}
      >
        <span className="block">{words(title, 0)}</span>
        {highlight && (
          <span className="block">
            {words(
              highlight,
              titleWords,
              '-mb-[0.15em] bg-gradient-to-r from-accent to-accent-light bg-clip-text pb-[0.15em] text-transparent',
            )}
          </span>
        )}
      </h2>

      {description && (
        <motion.p
          className={`mt-5 max-w-2xl text-base leading-relaxed sm:text-lg sm:leading-8 ${
            inverse ? 'text-inverse-foreground/65' : 'text-muted'
          } ${centered ? 'mx-auto' : ''}`}
          initial={reduced ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.25 }}
        >
          {description}
        </motion.p>
      )}
    </header>
  )
}
