import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import {
  getPortfolioProjectMeta,
  projectFeedback,
  type ProjectFeedback,
} from '../data/content'
import {
  IconArrowLeft,
  IconArrowRight,
  IconStar,
  serviceIcons,
} from './Icons'
import SectionHeader from './SectionHeader'

const AUTO_ADVANCE_MS = 7000

const cardMotion = {
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
}

const serviceTags = [
  {
    key: 'research',
    label: 'Research',
    fullLabel: 'Research Support',
    icon: serviceIcons.research,
    className:
      'border-white/20 bg-white/15 text-white backdrop-blur-md',
  },
  {
    key: 'development',
    label: 'Development',
    fullLabel: 'Development',
    icon: serviceIcons.web,
    className:
      'border-white/20 bg-white/15 text-white backdrop-blur-md',
  },
] as const

const serviceTagsLight = [
  {
    key: 'research',
    label: 'Research',
    fullLabel: 'Research Support',
    icon: serviceIcons.research,
    className: 'border-accent/20 bg-accent-muted/80 text-accent',
  },
  {
    key: 'development',
    label: 'Development',
    fullLabel: 'Development',
    icon: serviceIcons.web,
    className: 'border-emerald-200/80 bg-emerald-50/90 text-emerald-800',
  },
] as const

function getPlacementRank(placement: string): string {
  const match = placement.match(/^(\d+\w+)/i)
  return match?.[1]?.toUpperCase() ?? placement.split(' ')[0]?.toUpperCase()
}

function ServiceTags({
  compact = false,
  onImage = false,
}: {
  compact?: boolean
  onImage?: boolean
}) {
  const tags = onImage ? serviceTags : serviceTagsLight

  return (
    <div className="flex flex-wrap gap-1.5">
      {tags.map((tag) => {
        const Icon = tag.icon
        return (
          <span
            key={tag.key}
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase ${
              tag.className
            }`}
          >
            <Icon className="h-3 w-3 shrink-0" />
            {compact ? tag.label : tag.fullLabel}
          </span>
        )
      })}
    </div>
  )
}

function AchievementBadge({
  achievement,
  projectId,
  compact = false,
  isActive = false,
}: {
  achievement: NonNullable<ProjectFeedback['achievement']>
  projectId?: string
  compact?: boolean
  isActive?: boolean
}) {
  const rank = getPlacementRank(achievement.placement)
  const categoryNote =
    projectId === 'hiraya'
      ? 'Different category from Initify — Robotics & Intelligent Machines'
      : projectId === 'initify'
        ? 'Different category from Hiraya — STEM Innovation Expo'
        : null

  if (compact) {
    return (
      <div
        className={`mt-3 w-full rounded-xl border border-amber-200/70 bg-gradient-to-br from-amber-50 via-yellow-50/90 to-amber-100/70 p-3 shadow-sm transition-all duration-300 ${
          isActive ? 'shadow-md shadow-amber-200/40' : ''
        }`}
      >
        <div className="flex items-start gap-3">
          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 text-[11px] font-bold text-white shadow-lg shadow-amber-500/30 ring-2 ring-white/70">
            {rank.replace(/[^0-9]/g, '') || '★'}
          </span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold tracking-tight text-amber-950">
              {achievement.placement}
            </p>
            <p className="mt-0.5 text-[11px] font-medium leading-snug text-amber-900/80">
              {achievement.fairCategory}
            </p>
            {categoryNote && (
              <p
                className={`mt-1.5 text-[10px] leading-snug text-amber-800/75 ${
                  isActive ? 'line-clamp-none' : 'line-clamp-2'
                }`}
              >
                {categoryNote}
              </p>
            )}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-amber-300/50 bg-gradient-to-br from-amber-50 via-white to-yellow-50 p-[1px] shadow-lg shadow-amber-200/50">
      <div className="relative overflow-hidden rounded-[calc(1rem-1px)] bg-gradient-to-br from-amber-50/95 via-white to-yellow-50/90 px-4 py-3.5 sm:px-5 sm:py-4">
        <div
          className="pointer-events-none absolute -top-8 -right-8 h-24 w-24 rounded-full bg-amber-300/25 blur-2xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-300/80 to-transparent"
          aria-hidden="true"
        />

        <div className="relative flex items-center gap-4">
          <div className="relative shrink-0">
            <span
              className="absolute -inset-1 rounded-[1.1rem] bg-amber-400/20 blur-md"
              aria-hidden="true"
            />
            <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-400 via-amber-500 to-amber-700 shadow-lg shadow-amber-600/25 ring-2 ring-white/80">
              <span className="text-center text-sm leading-none font-bold tracking-tight text-white">
                {rank}
              </span>
            </span>
            <span className="absolute -bottom-1 left-1/2 h-2 w-8 -translate-x-1/2 rounded-full bg-amber-500/35 blur-sm" />
          </div>

          <div className="min-w-0">
            <p className="type-eyebrow text-amber-700/80">Achievement</p>
            <p className="mt-1 text-base font-bold tracking-tight text-amber-950 sm:text-lg">
              {achievement.placement}
            </p>
            <p className="mt-1 inline-flex w-fit rounded-full border border-amber-300/50 bg-amber-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-amber-900">
              {achievement.fairCategory}
            </p>
            <p className="mt-2 text-xs leading-relaxed text-amber-900/70 sm:text-sm">
              {achievement.event}
            </p>
            {categoryNote && (
              <p className="mt-2 text-xs font-medium text-amber-800/90 sm:text-sm">
                {categoryNote}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

function FairAchievementsNote() {
  const hiraya = projectFeedback.find((item) => item.id === 'hiraya')
  const initify = projectFeedback.find((item) => item.id === 'initify')

  if (!hiraya?.achievement || !initify?.achievement) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="relative overflow-hidden rounded-[1.35rem] border border-amber-200/70 bg-gradient-to-br from-amber-50/95 via-white to-yellow-50/50 p-5 shadow-sm sm:rounded-[1.5rem] sm:p-6"
    >
      <div
        className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-300/20 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-xl">
          <p className="type-eyebrow text-amber-800/85">Fair achievements</p>
          <h3 className="mt-2 text-base font-semibold tracking-tight text-foreground sm:text-lg">
            Hiraya and Initify both placed 4th — in different categories
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            Hiraya at the STEM Innovation Expo and Initify at the Division Science Technology Fair,
            each in its own category.
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-2 rounded-2xl border border-amber-200/70 bg-white/80 px-4 py-3 shadow-sm">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 text-sm font-bold text-white shadow-md shadow-amber-500/25">
            4th
          </span>
          <div>
            <p className="text-xs font-semibold text-amber-950">Two projects</p>
            <p className="text-[11px] text-muted">Same placement, different fairs</p>
          </div>
        </div>
      </div>

      <div className="relative mt-5 grid gap-3 sm:grid-cols-2">
        {[hiraya, initify].map((project) => {
          const meta = getPortfolioProjectMeta(project.id)

          return (
            <div
              key={project.id}
              className="overflow-hidden rounded-xl border border-amber-200/60 bg-white/90 shadow-sm"
            >
              {meta.previewSrc && (
                <div className="relative h-16 overflow-hidden">
                  <img
                    src={meta.previewSrc}
                    alt=""
                    aria-hidden="true"
                    className="h-full w-full object-cover object-center"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-black/10" />
                  <p className="absolute bottom-2 left-3 text-sm font-semibold text-white">
                    {project.project}
                  </p>
                </div>
              )}
              <div className="px-4 py-3.5">
                {!meta.previewSrc && (
                  <p className="text-sm font-semibold text-foreground">{project.project}</p>
                )}
                <p className="mt-1 text-sm font-medium text-amber-900">
                  {project.achievement!.fairCategory}
                </p>
                <p className="mt-1 text-xs text-muted">
                  {project.achievement!.placement} · {project.achievement!.event}
                </p>
              </div>
            </div>
          )
        })}
      </div>
    </motion.div>
  )
}

function ProjectSelector({
  items,
  activeIndex,
  onSelect,
}: {
  items: ProjectFeedback[]
  activeIndex: number
  onSelect: (index: number) => void
}) {
  return (
    <div
      className="grid grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-5"
      role="tablist"
      aria-label="Choose a project story"
    >
      {items.map((item, index) => {
        const isActive = index === activeIndex
        const { previewSrc, accent } = getPortfolioProjectMeta(item.id)

        return (
          <motion.button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls="feedback-stage-panel"
            id={`feedback-tab-${item.id}`}
            onClick={() => onSelect(index)}
            initial={cardMotion.initial}
            whileInView={cardMotion.animate}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ ...cardMotion.transition, delay: index * 0.08 }}
            whileHover={isActive ? undefined : { y: -6 }}
            whileTap={{ scale: 0.985 }}
            className={`group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[1.35rem] border text-left transition-[box-shadow,border-color] duration-300 sm:rounded-[1.5rem] ${
              isActive
                ? 'border-transparent bg-white shadow-2xl'
                : 'border-border/70 bg-white/90 shadow-md hover:border-border hover:shadow-xl'
            }`}
            style={
              isActive
                ? {
                    boxShadow: `0 28px 50px -20px ${accent}55, 0 0 0 2px ${accent}45`,
                  }
                : undefined
            }
          >
            {previewSrc ? (
              <div className="relative aspect-[16/10] shrink-0 overflow-hidden">
                <img
                  src={previewSrc}
                  alt=""
                  aria-hidden="true"
                  className={`h-full w-full object-cover object-center transition-all duration-500 ${
                    isActive
                      ? 'scale-100'
                      : 'scale-[1.03] saturate-[0.85] group-hover:scale-105 group-hover:saturate-100'
                  }`}
                  loading="lazy"
                  decoding="async"
                />
                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/5"
                  aria-hidden="true"
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-50"
                  style={{
                    background: `linear-gradient(135deg, ${accent}55 0%, transparent 55%)`,
                  }}
                  aria-hidden="true"
                />

                <span className="absolute top-3 left-3 rounded-full border border-white/20 bg-black/30 px-2.5 py-1 text-[10px] font-bold tracking-[0.18em] text-white/95 uppercase tabular-nums backdrop-blur-md">
                  {String(index + 1).padStart(2, '0')}
                </span>

                {isActive && (
                  <motion.span
                    layoutId="feedback-active-pill"
                    className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold text-white shadow-lg backdrop-blur-md"
                    style={{ backgroundColor: `${accent}dd` }}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    Selected
                  </motion.span>
                )}

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-lg font-semibold tracking-tight text-white drop-shadow-sm sm:text-xl">
                    {item.project}
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium tracking-[0.16em] text-white/70 uppercase">
                    Project story
                  </p>
                </div>
              </div>
            ) : (
              <div className="px-4 pt-4 sm:px-5 sm:pt-5">
                <p
                  className={`text-lg font-semibold tracking-tight sm:text-xl ${
                    isActive ? 'text-accent' : 'text-foreground'
                  }`}
                >
                  {item.project}
                </p>
                <p className="mt-1 text-xs text-muted tabular-nums">
                  Project {String(index + 1).padStart(2, '0')}
                </p>
              </div>
            )}

            <div className="flex flex-1 flex-col px-4 pt-3 pb-4 sm:px-5 sm:pb-5">
              <ServiceTags compact />

              {item.achievement ? (
                <AchievementBadge
                  achievement={item.achievement}
                  projectId={item.id}
                  compact
                  isActive={isActive}
                />
              ) : (
                previewSrc && (
                  <p className="mt-3 text-xs leading-relaxed text-muted">
                    Client feedback on research support and development delivery.
                  </p>
                )
              )}
            </div>

            <div
              className={`h-1 w-full transition-opacity duration-300 ${
                isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-70'
              }`}
              style={{
                background: `linear-gradient(90deg, ${accent}, ${accent}99, transparent)`,
              }}
              aria-hidden="true"
            />
          </motion.button>
        )
      })}
    </div>
  )
}

function QuoteStage({
  item,
  index,
  total,
  onPrev,
  onNext,
}: {
  item: ProjectFeedback
  index: number
  total: number
  onPrev: () => void
  onNext: () => void
}) {
  const { accent } = getPortfolioProjectMeta(item.id)

  return (
    <div
      id="feedback-stage-panel"
      role="tabpanel"
      aria-labelledby={`feedback-tab-${item.id}`}
      className="relative isolate overflow-hidden rounded-[1.75rem] border border-border/80 bg-white shadow-xl shadow-accent/5 sm:rounded-[2rem]"
    >
      <div
        className="pointer-events-none absolute inset-y-0 left-0 w-1.5"
        style={{ background: `linear-gradient(180deg, ${accent}, ${accent}55)` }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-accent-muted/50 via-white to-emerald-50/30"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
        aria-hidden="true"
      />

      <div className="relative p-6 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 flex-col gap-3">
            <ServiceTags />
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex items-center gap-1 rounded-full border border-amber-200/80 bg-amber-50/90 px-3 py-1.5"
                aria-label={`${item.rating} out of 5 stars`}
              >
                {Array.from({ length: item.rating }, (_, starIndex) => (
                  <IconStar key={starIndex} className="h-3.5 w-3.5 text-amber-500" />
                ))}
                <span className="ml-1 text-xs font-semibold text-amber-900">
                  {item.rating}.0
                </span>
              </div>
              {item.achievement && (
                <div className="hidden sm:block">
                  <AchievementBadge achievement={item.achievement} projectId={item.id} />
                </div>
              )}
            </div>
            {item.achievement && (
              <div className="sm:hidden">
                <AchievementBadge achievement={item.achievement} projectId={item.id} />
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 sm:shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project feedback"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-elevated text-foreground/70 transition-all hover:border-accent/25 hover:bg-accent-muted/40 hover:text-accent"
            >
              <IconArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project feedback"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-elevated text-foreground/70 transition-all hover:border-accent/25 hover:bg-accent-muted/40 hover:text-accent"
            >
              <IconArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-8"
          >
            <div className="grid gap-4 sm:grid-cols-[auto_1fr] sm:gap-5">
              <span
                className="text-5xl leading-none font-semibold select-none sm:pt-1 sm:text-6xl"
                style={{ color: `${accent}22` }}
                aria-hidden="true"
              >
                “
              </span>
              <blockquote
                className={`min-w-0 font-medium text-foreground ${
                  item.quote.length > 220
                    ? 'text-sm leading-[1.75] sm:text-base'
                    : 'text-lg leading-relaxed text-balance sm:text-xl lg:text-2xl lg:leading-[1.45]'
                }`}
              >
                {item.quote}
              </blockquote>
            </div>

            <footer className="mt-8 flex flex-col gap-3 border-t border-border/80 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-base font-semibold text-foreground sm:text-lg">{item.project}</p>
                <p className="mt-1 text-xs text-muted">Research support & development</p>
              </div>
              <p className="text-xs font-medium tracking-[0.18em] text-muted uppercase tabular-nums">
                {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
              </p>
            </footer>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="relative border-t border-border/80 bg-elevated/50 px-6 py-4 sm:px-8">
        <div className="h-1 overflow-hidden rounded-full bg-border">
          <motion.div
            key={`${item.id}-progress`}
            className="h-full origin-left rounded-full"
            style={{
              background: `linear-gradient(90deg, ${accent}, ${accent}aa)`,
            }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: AUTO_ADVANCE_MS / 1000, ease: 'linear' }}
          />
        </div>
      </div>
    </div>
  )
}

export default function Feedback() {
  const reducedMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const activeItem = projectFeedback[activeIndex]

  const goTo = useCallback((index: number) => {
    const nextIndex = (index + projectFeedback.length) % projectFeedback.length
    setActiveIndex(nextIndex)
  }, [])

  const goNext = useCallback(() => {
    goTo(activeIndex + 1)
  }, [activeIndex, goTo])

  const goPrev = useCallback(() => {
    goTo(activeIndex - 1)
  }, [activeIndex, goTo])

  useEffect(() => {
    if (reducedMotion || paused) return

    const timer = window.setInterval(goNext, AUTO_ADVANCE_MS)
    return () => window.clearInterval(timer)
  }, [activeIndex, goNext, paused, reducedMotion])

  return (
    <section
      id="feedback"
      className="relative overflow-hidden border-t border-border bg-elevated"
      aria-labelledby="feedback-heading"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false)
        }
      }}
    >
      <div className="absolute inset-0 grid-pattern opacity-25" aria-hidden="true" />
      <div
        className="hero-gradient pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />

      <div className="container-narrow relative isolate section-padding">
        <SectionHeader
          id="feedback-heading"
          label="Feedback"
          title="What projects sound like after delivery"
          description="Real feedback from selected builds — including Hiraya (STEM Innovation Expo) and Initify (Robotics & Intelligent Machines at DSTF), both with 4th place finishes in different categories."
        />

        <div className="section-content space-y-6 sm:space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-6 sm:space-y-8"
          >
            <ProjectSelector
              items={projectFeedback}
              activeIndex={activeIndex}
              onSelect={goTo}
            />

            <QuoteStage
              item={activeItem}
              index={activeIndex}
              total={projectFeedback.length}
              onPrev={goPrev}
              onNext={goNext}
            />

            <FairAchievementsNote />

            <div className="overflow-hidden rounded-[1.75rem] border border-accent/15 bg-gradient-to-br from-accent-muted/40 via-white to-elevated p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <p className="type-eyebrow text-accent">Ready when you are</p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                    Want a project that feels this clear?
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                    We share progress early, welcome feedback often, and deliver work you can
                    actually use.
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                  <a
                    href="#contact"
                    className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-inverse-foreground shadow-sm transition-all hover:bg-accent-light"
                  >
                    Start a project
                    <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href="#portfolio"
                    className="inline-flex items-center justify-center rounded-xl border border-border bg-white px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-accent/30 hover:text-accent"
                  >
                    View our work
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
