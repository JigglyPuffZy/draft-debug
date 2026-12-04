import { useCallback, useEffect, useMemo, useRef, useState, type PointerEvent } from 'react'
import {
  AnimatePresence,
  motion,
  type MotionValue,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import {
  portfolioProjects,
  type PortfolioPlatformPreview,
  type PortfolioProject,
} from '../data/content'
import { IconArrowRight, IconCheck, IconLock, serviceIcons } from './Icons'
import EditorialHeader from './EditorialHeader'
import PortfolioVisual from './PortfolioVisual'
import PortfolioLightbox from './PortfolioLightbox'

const ease = [0.22, 1, 0.36, 1] as const

type Filter = 'all' | 'development' | 'research'

const filters: { label: string; value: Filter }[] = [
  { label: 'All work', value: 'all' },
  { label: 'Development', value: 'development' },
  { label: 'Research', value: 'research' },
]

const pad = (n: number) => String(n).padStart(2, '0')

function techTags(tech: string) {
  return tech
    .split('·')
    .map((t) => t.trim())
    .filter(Boolean)
}

/* ------------------------------------------------------------------ */
/*  Filter tabs                                                        */
/* ------------------------------------------------------------------ */

function FilterTabs({
  value,
  onChange,
  counts,
}: {
  value: Filter
  onChange: (f: Filter) => void
  counts: Record<Filter, number>
}) {
  return (
    <div
      className="flex w-full gap-1 overflow-x-auto rounded-full border border-border/80 bg-elevated/80 p-1 shadow-sm backdrop-blur sm:w-auto"
      role="tablist"
      aria-label="Filter portfolio projects"
    >
      {filters.map((f) => {
        const active = value === f.value
        const isResearch = f.value === 'research'
        return (
          <button
            key={f.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(f.value)}
            className={`relative flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 sm:flex-none ${
              active ? 'text-inverse-foreground' : 'text-muted hover:text-foreground'
            }`}
          >
            {active && (
              <motion.span
                layoutId="pf-filter-pill"
                className="absolute inset-0 rounded-full bg-accent shadow-md shadow-accent/25"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10">{f.label}</span>
            <span
              className={`relative z-10 inline-flex items-center rounded-full px-1.5 text-[10px] font-semibold tabular-nums ${
                active ? 'bg-white/20 text-inverse-foreground' : 'bg-elevated-2 text-muted'
              }`}
            >
              {isResearch && counts.research === 0 ? (
                <IconLock className="my-0.5 h-3 w-3" />
              ) : (
                counts[f.value]
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Device frames                                                      */
/* ------------------------------------------------------------------ */

function slugHost(project: PortfolioProject) {
  return `${project.id.replace(/[^a-z0-9]/g, '')}.app`
}

function DeviceShot({
  project,
  image,
  className = '',
}: {
  project: PortfolioProject
  image: PortfolioPlatformPreview
  className?: string
}) {
  const locked = project.locked || image.locked || !image.src
  const isWeb = image.label === 'Web'
  const Icon = isWeb ? serviceIcons.web : serviceIcons.mobile

  return (
    <div
      className={`overflow-hidden rounded-2xl bg-[#0f0f0f] shadow-[0_50px_90px_-35px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.14)] ${className}`}
    >
      {/* chrome */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-3 py-2">
        <span className="flex gap-1" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-red-400/80" />
          <span className="h-2 w-2 rounded-full bg-amber-400/80" />
          <span className="h-2 w-2 rounded-full bg-accent-light/80" />
        </span>
        <span className="mx-auto flex min-w-0 items-center gap-1.5 rounded-md bg-white/[0.06] px-2.5 py-0.5 text-[10px] text-white/55">
          <Icon className="h-3 w-3 shrink-0" />
          <span className="truncate">
            {isWeb ? slugHost(project) : `${project.title} · ${image.label}`}
          </span>
        </span>
      </div>
      <div className="relative aspect-[5/3] overflow-hidden">
        {image.src && (
          <img
            src={image.src}
            alt={image.alt}
            className={`absolute inset-0 h-full w-full object-cover ${
              locked ? 'scale-105 blur-sm brightness-50' : ''
            }`}
            loading="lazy"
            decoding="async"
            draggable={false}
          />
        )}
        {locked && (
          <div className="absolute inset-0 flex items-center justify-center bg-inverse/60 text-center">
            <div className="px-4">
              <IconLock className="mx-auto h-6 w-6 text-accent-light" />
              <p className="mt-2 text-sm font-semibold text-white">{image.label} preview locked</p>
            </div>
          </div>
        )}
        <span
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Desktop: pinned horizontal gallery                                 */
/* ------------------------------------------------------------------ */

function GalleryPanel({
  project,
  index,
  count,
  progress,
  onOpen,
  onHover,
}: {
  project: PortfolioProject
  index: number
  count: number
  progress: MotionValue<number>
  onOpen: () => void
  onHover: (on: boolean) => void
}) {
  const span = count > 1 ? 1 / (count - 1) : 1
  const center = index * span

  // device reveal as the panel slides in
  const clip = useTransform(
    progress,
    [center - span * 0.85, center - span * 0.1],
    ['inset(12% 12% 12% 70% round 28px)', 'inset(0% 0% 0% 0% round 16px)'],
  )
  const devScale = useTransform(progress, [center - span, center, center + span], [0.9, 1, 0.94])
  // title travels at a different speed than the track
  const titleX = useTransform(progress, [center - span, center + span], ['22%', '-22%'])
  const numY = useTransform(progress, [center - span, center + span], ['30%', '-30%'])

  const [primary, secondary] = project.images
  const tags = techTags(project.tech)
  const platforms = project.images.map((i) => i.label).join(' + ')

  return (
    <article
      className="relative h-[min(68vh,620px)] w-[min(82vw,1120px)] shrink-0 overflow-hidden rounded-[32px] bg-inverse text-inverse-foreground shadow-[0_60px_120px_-50px_rgba(20,20,20,0.7)]"
      aria-label={`${project.title} — ${project.type}`}
    >
      {/* accent atmosphere */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(70% 90% at 85% 10%, ${project.accent}b3 0%, ${project.accent}33 40%, transparent 72%), radial-gradient(50% 60% at 0% 100%, ${project.accent}40, transparent 70%)`,
        }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px]"
        aria-hidden="true"
      />
      <span
        className="pointer-events-none absolute inset-0 rounded-[32px] ring-1 ring-white/10 ring-inset"
        aria-hidden="true"
      />

      {/* big index numeral */}
      <motion.span
        className="pointer-events-none absolute top-6 left-8 font-mono text-[7rem] leading-none font-semibold tracking-[-0.08em] text-transparent [-webkit-text-stroke:1px_rgba(245,245,244,0.18)]"
        style={{ y: numY }}
        aria-hidden="true"
      >
        {pad(index + 1)}
      </motion.span>

      {/* copy */}
      <div className="absolute top-[25%] left-8 z-10 w-[32%] xl:left-10">
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase backdrop-blur">
            {project.type}
          </span>
          <span className="rounded-full border border-white/15 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-white/70 uppercase">
            {platforms}
          </span>
        </div>
        <p className="mt-4 line-clamp-4 text-[15px] leading-relaxed text-inverse-foreground/80 xl:line-clamp-none xl:text-base">
          {project.description}
        </p>
        <ul className="mt-4 hidden flex-wrap gap-1.5 xl:flex">
          {tags.slice(0, 4).map((tag) => (
            <li
              key={tag}
              className="rounded-full bg-white/[0.08] px-2.5 py-1 text-[11px] text-inverse-foreground/80"
            >
              {tag}
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="group mt-6 inline-flex items-center gap-2 rounded-full bg-elevated px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:bg-accent-muted"
        >
          Discuss a similar project
          <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>

      {/* devices */}
      <motion.div
        className="absolute top-[9%] right-[4%] z-10 w-[55%]"
        style={{ clipPath: clip, scale: devScale }}
      >
        <button
          type="button"
          onClick={onOpen}
          onPointerEnter={(e) => e.pointerType === 'mouse' && onHover(true)}
          onPointerLeave={() => onHover(false)}
          onFocus={() => onHover(false)}
          aria-label={`Open ${project.title} preview`}
          className={`relative block w-full cursor-none rounded-2xl text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-4 focus-visible:ring-offset-inverse ${
            secondary ? 'pb-[20%]' : ''
          }`}
        >
          {primary && (
            <DeviceShot project={project} image={primary} className={secondary ? 'w-[88%]' : ''} />
          )}
          {secondary && (
            <DeviceShot
              project={project}
              image={secondary}
              className="absolute right-[2%] bottom-[2%] w-[50%] rotate-[1.5deg]"
            />
          )}
        </button>
      </motion.div>

      {/* parallax title */}
      <motion.h3
        className="pointer-events-none absolute bottom-[4%] left-6 z-20 text-[clamp(3.5rem,7.5vw,7rem)] leading-[0.9] font-semibold tracking-[-0.055em] whitespace-nowrap text-inverse-foreground mix-blend-normal"
        style={{ x: titleX }}
      >
        {project.title}
      </motion.h3>
    </article>
  )
}

function EndPanel() {
  return (
    <article className="relative flex h-[min(68vh,620px)] w-[min(52vw,640px)] shrink-0 flex-col justify-end overflow-hidden rounded-[32px] bg-gradient-to-br from-accent to-accent-light p-10 text-inverse-foreground">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px]"
        aria-hidden="true"
      />
      <p className="relative text-xs font-semibold tracking-[0.18em] text-white/70 uppercase">
        Next up
      </p>
      <p className="relative mt-3 text-[clamp(2.5rem,5vw,4.5rem)] leading-[0.95] font-semibold tracking-[-0.045em]">
        Your project could be next.
      </p>
      <p className="relative mt-4 max-w-sm text-base text-white/80">
        A build, research support, or both — tell us what you need and we'll reply with a clear
        next step.
      </p>
      <div className="relative mt-7 flex flex-wrap gap-3">
        <a
          href="#contact"
          className="group inline-flex items-center gap-2 rounded-full bg-elevated px-5 py-3 text-sm font-semibold text-foreground transition-transform hover:-translate-y-0.5"
        >
          Start a project
          <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
        </a>
        <a
          href="#services"
          className="inline-flex items-center gap-2 rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          View services
        </a>
      </div>
    </article>
  )
}

function PinnedGallery({
  projects,
  onOpen,
}: {
  projects: PortfolioProject[]
  onOpen: (p: PortfolioProject) => void
}) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const [distance, setDistance] = useState(0)
  const [active, setActive] = useState(0)
  const [hover, setHover] = useState(false)

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current
      if (!track) return
      setDistance(Math.max(0, track.scrollWidth - window.innerWidth))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [projects.length])

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ['start start', 'end end'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 160, damping: 30, mass: 0.35 })
  const x = useTransform(smooth, (v) => -v * distance)

  // panel count incl. the closing panel
  const count = projects.length + 1
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(projects.length - 1, Math.round(v * (count - 1)))
    setActive((prev) => (prev === i ? prev : i))
  })

  // cursor pill
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const spx = useSpring(px, { stiffness: 500, damping: 35 })
  const spy = useSpring(py, { stiffness: 500, damping: 35 })
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = stageRef.current?.getBoundingClientRect()
    if (!r) return
    px.set(e.clientX - r.left)
    py.set(e.clientY - r.top)
  }

  return (
    <div
      ref={wrapRef}
      className="relative hidden lg:block"
      style={{ height: `calc(100vh + ${distance}px)` }}
    >
      <div
        ref={stageRef}
        className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-20"
        onPointerMove={onMove}
      >
        {/* HUD */}
        <div className="container-narrow mb-6 flex items-end justify-between gap-6 px-12">
          <div className="flex items-end gap-3" aria-live="polite">
            <div className="relative h-12 overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={active}
                  className="block font-mono text-5xl leading-none font-semibold tracking-tighter text-foreground"
                  initial={{ y: '100%' }}
                  animate={{ y: '0%' }}
                  exit={{ y: '-100%' }}
                  transition={{ duration: 0.45, ease }}
                >
                  {pad(active + 1)}
                </motion.span>
              </AnimatePresence>
            </div>
            <span className="mb-1 font-mono text-sm text-muted">/ {pad(projects.length)}</span>
          </div>
          <div className="mb-2 flex flex-1 items-center gap-4">
            <div className="h-px flex-1 overflow-hidden bg-border">
              <motion.div
                className="h-full origin-left bg-gradient-to-r from-accent to-accent-light"
                style={{ scaleX: smooth }}
              />
            </div>
            <span className="type-label inline-flex items-center gap-1.5 text-[11px]">
              Scroll
              <IconArrowRight className="h-3 w-3" />
            </span>
          </div>
        </div>

        {/* track */}
        <motion.div
          ref={trackRef}
          className="flex w-max gap-8 pr-[8vw] pl-[max(3rem,calc((100vw-72rem)/2+3rem))]"
          style={{ x }}
        >
          {projects.map((project, i) => (
            <GalleryPanel
              key={project.id}
              project={project}
              index={i}
              count={count}
              progress={smooth}
              onOpen={() => onOpen(project)}
              onHover={setHover}
            />
          ))}
          <EndPanel />
        </motion.div>

        {/* cursor "View" pill */}
        <motion.span
          className="pointer-events-none absolute top-0 left-0 z-30 -translate-x-1/2 -translate-y-1/2"
          style={{ x: spx, y: spy }}
          aria-hidden="true"
        >
          <motion.span
            className="flex h-24 w-24 items-center justify-center rounded-full bg-elevated text-xs font-bold tracking-[0.16em] text-foreground uppercase shadow-[0_20px_50px_-10px_rgba(0,0,0,0.5)]"
            initial={false}
            animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 28 }}
          >
            View
          </motion.span>
        </motion.span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Mobile / reduced motion: snap carousel                             */
/* ------------------------------------------------------------------ */

function Carousel({
  projects,
  always,
  onOpen,
}: {
  projects: PortfolioProject[]
  always: boolean
  onOpen: (p: PortfolioProject) => void
}) {
  const reduced = useReducedMotion()
  const trackRef = useRef<HTMLDivElement>(null)
  const { scrollXProgress } = useScroll({ container: trackRef })
  const progress = useSpring(scrollXProgress, { stiffness: 200, damping: 30 })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollXProgress, 'change', (v) => {
    setActive(Math.min(projects.length - 1, Math.round(v * projects.length)))
  })

  return (
    <div className={`container-narrow px-4 sm:px-8 ${always ? 'lg:px-12' : 'lg:hidden'}`}>
      <div
        ref={trackRef}
        className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-4 pb-3 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
        role="list"
        aria-label="Projects"
      >
        {projects.map((project, i) => (
          <motion.article
            key={project.id}
            role="listitem"
            initial={reduced ? false : { opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease, delay: Math.min(i, 2) * 0.08 }}
            className="flex w-[86%] shrink-0 snap-start flex-col sm:w-[62%] lg:w-[44%]"
          >
            <PortfolioVisual
              project={project}
              indexLabel={`${pad(i + 1)} / ${pad(projects.length)}`}
              onOpen={() => onOpen(project)}
              compact
            />
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-mono text-sm text-accent">{pad(i + 1)}</span>
              <h3 className="text-3xl font-semibold tracking-[-0.04em] text-foreground">
                {project.title}
              </h3>
            </div>
            <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-muted uppercase">
              {project.type}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">{project.description}</p>
            <ul className="mt-3 flex flex-wrap gap-1.5">
              {techTags(project.tech).map((tag) => (
                <li
                  key={tag}
                  className="rounded-full border border-border/80 bg-elevated px-2.5 py-1 text-[11px] font-medium text-foreground/75"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </motion.article>
        ))}
        <article
          role="listitem"
          className="flex w-[70%] shrink-0 snap-start flex-col justify-end rounded-[28px] bg-gradient-to-br from-accent to-accent-light p-6 text-inverse-foreground sm:w-[45%] lg:w-[32%]"
        >
          <p className="text-3xl leading-[1] font-semibold tracking-[-0.04em]">
            Your project could be next.
          </p>
          <a
            href="#contact"
            className="mt-5 inline-flex items-center gap-2 self-start rounded-full bg-elevated px-4 py-2.5 text-sm font-semibold text-foreground"
          >
            Start a project
            <IconArrowRight className="h-4 w-4" />
          </a>
        </article>
      </div>

      <div className="mt-5 flex items-center gap-4">
        <span className="font-mono text-sm text-foreground tabular-nums" aria-live="polite">
          {pad(active + 1)} <span className="text-muted">/ {pad(projects.length)}</span>
        </span>
        <div className="h-[3px] flex-1 overflow-hidden rounded-full bg-border/80" aria-hidden="true">
          <motion.div
            className="h-full origin-left rounded-full bg-gradient-to-r from-accent to-accent-light"
            style={{ scaleX: progress }}
          />
        </div>
        <span className="type-label text-[11px]">Swipe</span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Research (confidential)                                            */
/* ------------------------------------------------------------------ */

function ResearchPanel() {
  const reduced = useReducedMotion()
  const ResearchIcon = serviceIcons.research
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease }}
      className="grid items-center gap-8 overflow-hidden rounded-[28px] border border-border/80 bg-elevated p-5 shadow-sm sm:p-8 lg:grid-cols-2 lg:gap-12"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-inverse sm:aspect-[5/4] lg:aspect-[4/5]">
        <img
          src="/portfolio/quiz-whirl-research-paper.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full scale-105 object-cover object-top blur-md brightness-[0.5] saturate-75"
          loading="lazy"
          decoding="async"
        />
        {!reduced && (
          <motion.div
            className="absolute inset-x-0 h-24 bg-gradient-to-b from-transparent via-accent-light/25 to-transparent"
            animate={{ top: ['-20%', '100%'] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: 'linear' }}
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="max-w-xs px-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-white shadow-lg shadow-accent/30">
              <IconLock className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-white">Research paper locked</p>
            <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
              Client research work stays confidential to protect academic integrity and privacy.
            </p>
          </div>
        </div>
      </div>

      <div>
        <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent-muted px-3 py-1 text-xs font-semibold text-accent">
          <ResearchIcon className="h-3.5 w-3.5" />
          Confidential by design
        </span>
        <h3 className="mt-4 text-3xl font-semibold tracking-[-0.03em] text-foreground sm:text-4xl">
          Papers, editing, and academic guidance
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          From capstone papers to journal-ready manuscripts — we help with editing, formatting,
          methodology review, and documentation so your research reads clearly and meets academic
          standards.
        </p>
        <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
          {[
            'Paper editing and revision',
            'Citation and formatting',
            'Methodology review',
            'Technical documentation',
          ].map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-xl border border-border/80 bg-surface px-3 py-2.5 text-sm text-foreground/85"
            >
              <IconCheck className="h-4 w-4 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <a
            href="#services"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-inverse-foreground shadow-sm transition-colors hover:bg-accent-light"
          >
            View research services
            <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-elevated px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent/30 hover:text-accent"
          >
            Request information
          </a>
        </div>
      </div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function Portfolio() {
  const reduced = useReducedMotion()
  const [filter, setFilter] = useState<Filter>('all')
  const [open, setOpen] = useState<PortfolioProject | null>(null)
  const closeLightbox = useCallback(() => setOpen(null), [])

  const counts = useMemo(
    () => ({
      all: portfolioProjects.length,
      development: portfolioProjects.filter((p) => p.category === 'development').length,
      research: portfolioProjects.filter((p) => p.category === 'research').length,
    }),
    [],
  )

  const filtered = portfolioProjects.filter((p) => filter === 'all' || p.category === filter)

  return (
    <section
      id="portfolio"
      className="relative border-t border-border bg-surface"
      aria-labelledby="portfolio-heading"
    >
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_70%_40%_at_50%_0%,black,transparent)]" />
        <div className="absolute -top-40 left-[-10%] h-[480px] w-[480px] rounded-full bg-glow blur-3xl" />
      </div>

      <div className="container-narrow relative px-4 pt-14 sm:px-8 sm:pt-16 lg:px-12 lg:pt-20">
        <EditorialHeader
          index="03"
          label="Work"
          id="portfolio-heading"
          title="Selected work,"
          highlight="shipped and in use."
          description="Mobile apps, web platforms, and research-backed builds. Scroll through the gallery and open any project for a closer look."
          aside={
            <span className="type-label hidden text-[11px] sm:inline">
              {pad(counts.all)} projects
            </span>
          }
        />

        <div className="mt-8 flex flex-col gap-4 sm:mt-10 sm:flex-row sm:items-center sm:justify-between">
          <FilterTabs value={filter} onChange={setFilter} counts={counts} />
          <p className="text-sm text-muted" aria-live="polite">
            {filtered.length === 0 && filter === 'research' ? (
              'Research work is private'
            ) : (
              <>
                Showing <span className="font-semibold text-accent">{filtered.length}</span> of{' '}
                {counts.all}
              </>
            )}
          </p>
        </div>
      </div>

      <div className="relative mt-8 pb-14 sm:mt-10 sm:pb-16 lg:mt-4 lg:pb-20">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {filtered.length > 0 ? (
              <>
                {!reduced && <PinnedGallery projects={filtered} onOpen={setOpen} />}
                <Carousel projects={filtered} always={Boolean(reduced)} onOpen={setOpen} />
              </>
            ) : (
              <div className="container-narrow px-4 sm:px-8 lg:px-12">
                {filter === 'research' ? (
                  <ResearchPanel />
                ) : (
                  <div className="rounded-2xl border border-dashed border-border bg-elevated/50 px-6 py-10 text-center text-sm font-semibold text-foreground">
                    No projects in this category yet
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      <PortfolioLightbox project={open} onClose={closeLightbox} />
    </section>
  )
}
