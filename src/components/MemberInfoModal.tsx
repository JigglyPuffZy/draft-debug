import { useEffect, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { MemberProfile } from '../data/memberProfiles'
import { IconArrowRight, IconCheck, IconClose } from './Icons'

interface MemberInfoModalProps {
  name: string
  image?: string
  profile: MemberProfile
  onClose: () => void
}

function SectionCard({
  title,
  subtitle,
  children,
  className = '',
}: {
  title: string
  subtitle?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section
      className={`rounded-2xl border border-border/80 bg-white p-4 shadow-sm sm:p-5 ${className}`}
    >
      <div className="flex items-start gap-3">
        <span
          className="mt-1 h-8 w-1 shrink-0 rounded-full bg-gradient-to-b from-accent to-accent-light"
          aria-hidden="true"
        />
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-foreground sm:text-base">{title}</h3>
          {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
          <div className="mt-3">{children}</div>
        </div>
      </div>
    </section>
  )
}

export default function MemberInfoModal({
  name,
  image,
  profile,
  onClose,
}: MemberInfoModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [onClose])

  return (
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="presentation"
        onClick={onClose}
      >
        <motion.div
          className="absolute inset-0 bg-[#0f1f19]/60 backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          aria-hidden="true"
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="member-info-title"
          className="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl border border-white/10 bg-[#f7faf8] shadow-2xl sm:rounded-3xl"
          initial={{ opacity: 0, y: 28, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.98 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-[#143d2f] via-accent to-[#1a6b4f] px-5 py-6 text-white sm:px-7 sm:py-7">
            <div
              className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-white/10 blur-3xl"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-16 left-1/3 h-32 w-32 rounded-full bg-accent-light/20 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative flex items-start gap-4">
              {image && (
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-white/25 shadow-lg sm:h-24 sm:w-24">
                  <img
                    src={image}
                    alt={`Portrait of ${name}`}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="type-eyebrow text-emerald-100/90">Profile information</p>
                    <h2
                      id="member-info-title"
                      className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl"
                    >
                      {name}
                    </h2>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-white/95 sm:text-base">
                      {profile.headline}
                    </p>
                    <p className="mt-2 inline-flex items-center gap-2 text-xs text-emerald-50/95 sm:text-sm">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-200" aria-hidden="true" />
                      {profile.location}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white/90 backdrop-blur-sm transition-colors hover:bg-white/20"
                    aria-label="Close profile information"
                  >
                    <IconClose className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="relative mt-5 flex flex-wrap gap-2">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-white/25 sm:text-sm"
              >
                {profile.email}
              </a>
              <a
                href={`tel:${profile.phone.replace(/\s/g, '')}`}
                className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-white/25 sm:text-sm"
              >
                {profile.phone}
              </a>
              {profile.portfolio && (
                <a
                  href={profile.portfolio}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-white/25 bg-white/15 px-3.5 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur-sm transition-colors hover:bg-white/25 sm:text-sm"
                >
                  Portfolio
                </a>
              )}
            </div>
          </div>

          <div className="space-y-4 overflow-y-auto px-4 py-4 sm:space-y-5 sm:px-6 sm:py-5">
            <SectionCard title="About" subtitle="Professional summary">
              <p className="rounded-xl border border-accent/10 bg-accent-muted/35 px-4 py-3.5 text-sm leading-relaxed text-foreground/90">
                {profile.summary}
              </p>
            </SectionCard>

            {profile.achievements.length > 0 && (
              <SectionCard title="Highlights" subtitle="Notable milestones and recognition">
                <ul className="grid gap-2 sm:grid-cols-2">
                  {profile.achievements.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 rounded-xl border border-accent/15 bg-accent-muted/30 px-3.5 py-3 text-xs leading-relaxed text-foreground/88 sm:text-sm"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent/15">
                        <IconCheck className="h-3 w-3 text-accent" />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </SectionCard>
            )}

            {profile.projects.length > 0 && (
              <SectionCard title="Selected projects" subtitle="Recent builds and contributions">
                <div className="grid gap-3 sm:grid-cols-2">
                  {profile.projects.map((project) => (
                    <article
                      key={`${project.name}-${project.period}`}
                      className="rounded-xl border border-border/70 bg-elevated/40 p-3.5 transition-colors hover:border-accent/20"
                    >
                      <p className="text-sm font-semibold text-foreground">{project.name}</p>
                      <p className="mt-1 text-xs font-medium text-accent">{project.role}</p>
                      <p className="mt-1 text-[11px] text-muted">{project.period}</p>
                      <p className="mt-2 text-xs leading-relaxed text-muted sm:text-sm">
                        {project.description}
                      </p>
                    </article>
                  ))}
                </div>
              </SectionCard>
            )}

            <div className="grid gap-4 lg:grid-cols-2">
              <SectionCard title="Education" subtitle="Academic background">
                <ul className="space-y-2.5">
                  {profile.education.map((item) => (
                    <li
                      key={`${item.school}-${item.period}`}
                      className="relative rounded-xl border border-border/70 bg-elevated/35 py-3 pl-4 pr-3"
                    >
                      <span
                        className="absolute inset-y-3 left-0 w-0.5 rounded-full bg-accent/50"
                        aria-hidden="true"
                      />
                      <p className="text-sm font-semibold text-foreground">{item.degree}</p>
                      <p className="mt-1 text-xs text-muted">{item.school}</p>
                      <p className="mt-1 text-[11px] font-medium text-accent">{item.period}</p>
                    </li>
                  ))}
                </ul>
              </SectionCard>

              <SectionCard title="Certifications" subtitle="Training and credentials">
                <ul className="flex flex-wrap gap-2">
                  {profile.certifications.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-accent/20 bg-accent-muted/45 px-3 py-1.5 text-[11px] font-medium text-accent sm:text-xs"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </SectionCard>
            </div>

            <SectionCard title="Skills" subtitle="Core strengths and tools">
              <div className="grid gap-3 sm:grid-cols-2">
                {profile.skillGroups.map((group) => (
                  <div
                    key={group.label}
                    className="rounded-xl border border-border/70 bg-elevated/30 p-3.5"
                  >
                    <p className="text-[11px] font-semibold tracking-wide text-accent uppercase">
                      {group.label}
                    </p>
                    <ul className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.items.map((item) => (
                        <li
                          key={item}
                          className="rounded-lg border border-border/60 bg-white px-2 py-1 text-[11px] font-medium text-muted"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </SectionCard>
          </div>

          <div className="shrink-0 border-t border-border/80 bg-white px-4 py-4 sm:px-6">
            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-medium text-inverse-foreground shadow-md shadow-accent/20 transition-all hover:bg-accent-light sm:w-auto"
            >
              Download full resume (PDF)
              <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
