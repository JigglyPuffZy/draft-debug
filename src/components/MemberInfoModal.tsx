import { useEffect, useRef, type ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { MemberProfile } from '../data/memberProfiles'
import { IconArrowRight, IconCheck, IconClose } from './Icons'

const ease = [0.22, 1, 0.36, 1] as const

interface MemberInfoModalProps {
  name: string
  image?: string
  profile: MemberProfile
  onClose: () => void
}

function Block({
  index,
  title,
  children,
}: {
  index: number
  title: string
  children: ReactNode
}) {
  const reduced = useReducedMotion()
  return (
    <motion.section
      className="border-t border-border/80 pt-5"
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease, delay: 0.15 + index * 0.06 }}
    >
      <h3 className="type-label text-[11px]">
        <span className="text-accent">({String(index + 1).padStart(2, '0')})</span> — {title}
      </h3>
      <div className="mt-4">{children}</div>
    </motion.section>
  )
}

export default function MemberInfoModal({
  name,
  image,
  profile,
  onClose,
}: MemberInfoModalProps) {
  const reduced = useReducedMotion()
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const previousFocus = document.activeElement as HTMLElement | null
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      )
      if (focusable.length === 0) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus?.()
    }
  }, [onClose])

  const blocks: { title: string; body: ReactNode }[] = [
    {
      title: 'About',
      body: (
        <p className="text-[15px] leading-relaxed text-foreground/85">{profile.summary}</p>
      ),
    },
  ]

  if (profile.achievements.length > 0) {
    blocks.push({
      title: 'Highlights',
      body: (
        <ul className="grid gap-2 sm:grid-cols-2">
          {profile.achievements.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2.5 rounded-xl border border-accent/15 bg-accent-muted/50 px-3.5 py-3 text-sm leading-relaxed text-foreground/85"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent text-inverse-foreground">
                <IconCheck className="h-3 w-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      ),
    })
  }

  if (profile.experience.length > 0) {
    blocks.push({
      title: 'Experience',
      body: (
        <ol className="relative space-y-5 border-l border-border pl-5">
          {profile.experience.map((job) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span
                className="absolute top-1.5 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-elevated bg-accent"
                aria-hidden="true"
              />
              <p className="text-sm font-semibold text-foreground">{job.role}</p>
              <p className="mt-0.5 text-xs text-muted">
                {job.company} · <span className="text-accent">{job.period}</span>
              </p>
              {job.highlights.length > 0 && (
                <ul className="mt-2 space-y-1">
                  {job.highlights.map((h) => (
                    <li key={h} className="text-xs leading-relaxed text-muted sm:text-sm">
                      — {h}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      ),
    })
  }

  if (profile.projects.length > 0) {
    blocks.push({
      title: 'Selected projects',
      body: (
        <div className="grid gap-3 sm:grid-cols-2">
          {profile.projects.map((project) => (
            <article
              key={`${project.name}-${project.period}`}
              className="group rounded-xl border border-border/80 bg-elevated p-4 transition-[border-color,box-shadow] duration-300 hover:border-accent/30 hover:shadow-md hover:shadow-accent/5"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-semibold text-foreground">{project.name}</p>
                <span className="shrink-0 text-[10px] font-medium text-muted">
                  {project.period}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-accent">{project.role}</p>
              <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                {project.description}
              </p>
            </article>
          ))}
        </div>
      ),
    })
  }

  blocks.push({
    title: 'Education & certifications',
    body: (
      <div className="grid gap-5 lg:grid-cols-2">
        <ul className="space-y-3">
          {profile.education.map((item) => (
            <li key={`${item.school}-${item.period}`}>
              <p className="text-sm font-semibold text-foreground">{item.degree}</p>
              <p className="mt-0.5 text-xs text-muted">{item.school}</p>
              <p className="mt-0.5 text-[11px] font-medium text-accent">{item.period}</p>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap content-start gap-1.5">
          {profile.certifications.map((item) => (
            <li
              key={item}
              className="rounded-full border border-accent/20 bg-accent-muted/60 px-3 py-1 text-[11px] font-medium text-accent"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    ),
  })

  blocks.push({
    title: 'Skills',
    body: (
      <div className="grid gap-4 sm:grid-cols-2">
        {profile.skillGroups.map((group) => (
          <div key={group.label}>
            <p className="text-xs font-semibold text-foreground">{group.label}</p>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-md border border-border/80 bg-elevated-2/60 px-2 py-1 text-[11px] font-medium text-muted"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    ),
  })

  const contactClass =
    'inline-flex max-w-full items-center truncate rounded-full border border-inverse-foreground/15 bg-inverse-foreground/5 px-3 py-1.5 text-xs font-medium text-inverse-foreground/85 transition-colors hover:border-accent-light/60 hover:text-inverse-foreground'

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-end justify-center sm:items-center sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      role="presentation"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-inverse/60 backdrop-blur-md" aria-hidden="true" />

      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="member-info-title"
        className="relative grid max-h-[92svh] w-full max-w-5xl grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-t-[1.75rem] border border-border/80 bg-elevated shadow-2xl sm:rounded-[1.75rem] md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)] md:grid-rows-1"
        initial={reduced ? false : { opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.45, ease }}
        onClick={(event) => event.stopPropagation()}
      >
        {/* identity rail */}
        <aside className="relative overflow-hidden bg-inverse p-5 text-inverse-foreground sm:p-6 md:flex md:flex-col">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(42,122,92,0.4),transparent_60%)]"
            aria-hidden="true"
          />
          <div className="relative flex items-start gap-4 md:flex-col">
            {image && (
              <motion.div
                className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-inverse-foreground/15 md:aspect-[4/5] md:h-auto md:w-full"
                initial={reduced ? false : { clipPath: 'inset(0 0 100% 0)' }}
                animate={{ clipPath: 'inset(0 0 0% 0)' }}
                transition={{ duration: 0.9, ease, delay: 0.1 }}
              >
                <img
                  src={image}
                  alt={`Portrait of ${name}`}
                  className="h-full w-full object-cover object-top"
                />
              </motion.div>
            )}
            <div className="min-w-0 flex-1 pr-10 md:pr-0">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-accent-light uppercase">
                Profile
              </p>
              <h2
                id="member-info-title"
                className="mt-1.5 text-xl leading-tight font-semibold tracking-[-0.02em] sm:text-2xl"
              >
                {name}
              </h2>
              <p className="mt-2 text-sm leading-snug text-inverse-foreground/70">
                {profile.headline}
              </p>
              <p className="mt-2 inline-flex items-center gap-2 text-xs text-inverse-foreground/55">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-light" aria-hidden="true" />
                {profile.location}
              </p>
            </div>
          </div>

          <div className="relative mt-4 flex flex-wrap gap-2 md:mt-6 md:flex-col md:items-start">
            <a href={`mailto:${profile.email}`} className={contactClass}>
              {profile.email}
            </a>
            <a href={`tel:${profile.phone.replace(/\s/g, '')}`} className={contactClass}>
              {profile.phone}
            </a>
            {profile.portfolio && (
              <a
                href={profile.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className={contactClass}
              >
                Portfolio ↗
              </a>
            )}
          </div>

          <a
            href={profile.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative mt-5 hidden items-center justify-between gap-2 rounded-full bg-accent-light py-1.5 pr-1.5 pl-5 text-sm font-medium text-inverse-foreground transition-colors hover:bg-accent md:mt-auto md:flex"
          >
            Download résumé (PDF)
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-inverse/30 transition-transform duration-300 group-hover:rotate-[-45deg]">
              <IconArrowRight className="h-4 w-4" />
            </span>
          </a>
        </aside>

        {/* details */}
        <div className="flex min-h-0 flex-col">
          <div className="min-h-0 flex-1 space-y-6 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7">
            {blocks.map((block, i) => (
              <Block key={block.title} index={i} title={block.title}>
                {block.body}
              </Block>
            ))}
          </div>
          <div className="shrink-0 border-t border-border/80 bg-elevated p-4 md:hidden">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-inverse-foreground"
            >
              Download résumé (PDF)
              <IconArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border/80 bg-elevated/90 text-foreground/80 shadow-sm backdrop-blur transition-[transform,color] duration-300 hover:rotate-90 hover:text-accent focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
          aria-label="Close profile information"
        >
          <IconClose className="h-5 w-5" />
        </button>
      </motion.div>
    </motion.div>
  )
}
