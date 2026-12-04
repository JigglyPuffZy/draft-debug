import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react'
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
  type PanInfo,
} from 'framer-motion'
import {
  getPortfolioProjectMeta,
  projectFeedback,
  type ProjectFeedback,
} from '../data/content'
import EditorialHeader from './EditorialHeader'
import { IconArrowLeft, IconArrowRight, IconStar } from './Icons'

const ease = [0.22, 1, 0.36, 1] as const
const AUTO_ADVANCE_MS = 8000

/**
 * Pull-quotes for the big stage. Each is an exact excerpt of the client's
 * own words (checked at runtime — if it no longer matches, the full quote
 * is used instead).
 */
const excerpts: Record<string, string> = {
  hiraya:
    'I really appreciate how you listen to our concerns and suggestions, especially whenever we have alterations or changes that we want to make sa app.',
  initify:
    "We are grateful that guided us clearly from Chapter 1 to Chapter 5, explained parts we didn't understand, and gave us constructive corrections on time.",
}

/** Short verbatim snippets for the marquee. */
const snippets: { id: string; text: string }[] = [
  { id: 'catcal', text: 'very professional, fast, and super easy to deal with' },
  { id: 'hiraya', text: 'always being accommodating and patient with us' },
  { id: 'initify', text: 'very helpful, approachable, and knowledgeable' },
  { id: 'catcal', text: 'great at communication' },
  { id: 'hiraya', text: 'malaking help po yung guidance, patience, and support ninyo' },
  { id: 'initify', text: "explained parts we didn't understand" },
].filter((s) => projectFeedback.find((p) => p.id === s.id)?.quote.includes(s.text))

function pullQuote(item: ProjectFeedback) {
  const ex = excerpts[item.id]
  return ex && item.quote.includes(ex) ? ex : item.quote
}

function rankOf(placement: string) {
  return placement.match(/^(\d+\w+)/i)?.[1] ?? placement.split(' ')[0]
}

/* ------------------------------------------------------------------ */
/*  Stars that fill in, then catch a shine                              */
/* ------------------------------------------------------------------ */

function ShineStars({ rating, itemKey }: { rating: number; itemKey: string }) {
  const reduced = useReducedMotion()
  return (
    <div
      className="relative inline-flex items-center gap-2 overflow-hidden rounded-full border border-inverse-foreground/10 bg-inverse-foreground/[0.06] px-3.5 py-2 backdrop-blur"
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      <span className="flex items-center gap-1">
        {Array.from({ length: 5 }, (_, s) => (
          <motion.span
            key={`${itemKey}-${s}`}
            initial={reduced ? false : { opacity: 0, scale: 0.2, rotate: -60 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 16, delay: 0.15 + s * 0.08 }}
          >
            <IconStar filled={s < rating} className="h-4 w-4 text-accent-light" />
          </motion.span>
        ))}
      </span>
      <span className="text-sm font-semibold text-inverse-foreground tabular-nums">
        {rating.toFixed(1)}
      </span>
      {!reduced && (
        <motion.span
          key={`shine-${itemKey}`}
          className="pointer-events-none absolute inset-y-0 w-10 -skew-x-12 bg-gradient-to-r from-transparent via-white/45 to-transparent"
          initial={{ left: '-30%' }}
          animate={{ left: '130%' }}
          transition={{ duration: 0.9, ease: 'easeInOut', delay: 0.75 }}
          aria-hidden="true"
        />
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  The stage — draggable kinetic quote                                  */
/* ------------------------------------------------------------------ */

function Stage({
  item,
  index,
  direction,
  onPrev,
  onNext,
  running,
  onTogglePlay,
  expanded,
  onToggleExpanded,
}: {
  item: ProjectFeedback
  index: number
  direction: number
  onPrev: () => void
  onNext: () => void
  running: boolean
  onTogglePlay: () => void
  expanded: boolean
  onToggleExpanded: () => void
}) {
  const reduced = useReducedMotion()
  const mx = useMotionValue(75)
  const my = useMotionValue(15)
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${mx}% ${my}%, rgba(42,122,92,0.30), transparent 65%)`

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 100)
    my.set(((e.clientY - r.top) / r.height) * 100)
  }

  const quote = pullQuote(item)
  const isExcerpt = quote !== item.quote
  const words = quote.split(' ')
  const stagger = Math.min(0.045, 1.1 / words.length)
  const { previewSrc } = getPortfolioProjectMeta(item.id)

  const onDragEnd = (_: unknown, info: PanInfo) => {
    const swipe = info.offset.x + info.velocity.x * 0.2
    if (swipe < -90) onNext()
    else if (swipe > 90) onPrev()
  }

  return (
    <div className="rounded-[2rem] bg-gradient-to-br from-accent-light/45 via-inverse-foreground/10 to-accent/30 p-px shadow-[0_50px_120px_-50px_rgba(42,122,92,0.6)]">
      <div
        id="feedback-stage-panel"
        role="tabpanel"
        aria-labelledby={`feedback-tab-${item.id}`}
        onPointerMove={onMove}
        className="relative isolate overflow-hidden rounded-[calc(2rem-1px)] bg-inverse-2 p-6 sm:p-10 lg:p-14"
      >
        <motion.div
          className="pointer-events-none absolute inset-0 -z-10"
          style={{ background: spotlight }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-[0.05] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:36px_36px]"
          aria-hidden="true"
        />

        {/* top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <ShineStars rating={item.rating} itemKey={item.id} />

          <div className="flex items-center gap-2">
            <span className="mr-1 hidden text-xs font-semibold tracking-[0.18em] text-inverse-foreground/45 tabular-nums sm:inline">
              {String(index + 1).padStart(2, '0')} / {String(projectFeedback.length).padStart(2, '0')}
            </span>
            <StageButton label="Previous feedback" onClick={onPrev}>
              <IconArrowLeft className="h-4 w-4" />
            </StageButton>
            <StageButton
              label={running ? 'Pause auto-play' : 'Play auto-play'}
              onClick={onTogglePlay}
              pressed={!running}
            >
              {running ? (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <rect x="6.5" y="5" width="3.5" height="14" rx="1" />
                  <rect x="14" y="5" width="3.5" height="14" rx="1" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true">
                  <path d="M8 5.5v13a1 1 0 001.5.86l10.5-6.5a1 1 0 000-1.72L9.5 4.64A1 1 0 008 5.5z" />
                </svg>
              )}
            </StageButton>
            <StageButton label="Next feedback" onClick={onNext}>
              <IconArrowRight className="h-4 w-4" />
            </StageButton>
          </div>
        </div>

        {/* draggable quote */}
        <div className="relative mt-8 sm:mt-12">
          <span
            className="pointer-events-none absolute -top-10 -left-3 -z-10 text-[9rem] leading-none font-semibold text-accent-light/25 select-none sm:-top-16 sm:-left-6 sm:text-[13rem]"
            aria-hidden="true"
          >
            “
          </span>

          <AnimatePresence mode="wait" custom={direction} initial={false}>
            <motion.div
              key={item.id}
              custom={direction}
              drag={reduced ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.35}
              onDragEnd={onDragEnd}
              className="cursor-grab touch-pan-y select-none active:cursor-grabbing"
              initial={reduced ? false : { opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={
                reduced
                  ? undefined
                  : { opacity: 0, x: direction * -60, filter: 'blur(6px)', transition: { duration: 0.3 } }
              }
              transition={{ duration: 0.5, ease }}
            >
              <blockquote className="text-[clamp(1.5rem,3.3vw,3rem)] leading-[1.18] font-semibold tracking-[-0.025em] text-balance text-inverse-foreground">
                {words.map((word, w) => (
                  <motion.span
                    key={`${word}-${w}`}
                    className="inline-block"
                    initial={reduced ? false : { opacity: 0, y: 18, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    transition={{ duration: 0.6, ease, delay: 0.08 + w * stagger }}
                  >
                    {word}
                    {' '}
                  </motion.span>
                ))}
              </blockquote>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* full feedback */}
        {isExcerpt && (
          <div className="mt-6">
            <button
              type="button"
              onClick={onToggleExpanded}
              aria-expanded={expanded}
              aria-controls="feedback-full-text"
              className="inline-flex items-center gap-2 rounded-full border border-inverse-foreground/15 px-4 py-2 text-xs font-semibold text-inverse-foreground/80 transition-colors hover:border-accent-light hover:text-inverse-foreground focus-visible:ring-2 focus-visible:ring-accent-light/50 focus-visible:outline-none"
            >
              {expanded ? 'Hide full feedback' : 'Read full feedback'}
              <motion.span animate={{ rotate: expanded ? 90 : 0 }} transition={{ duration: 0.3 }}>
                <IconArrowRight className="h-3.5 w-3.5" />
              </motion.span>
            </button>
            <AnimatePresence initial={false}>
              {expanded && (
                <motion.p
                  id="feedback-full-text"
                  className="mt-4 max-w-3xl overflow-hidden text-[15px] leading-relaxed text-inverse-foreground/70 sm:text-base sm:leading-7"
                  initial={reduced ? false : { height: 0, opacity: 0, filter: 'blur(6px)' }}
                  animate={{ height: 'auto', opacity: 1, filter: 'blur(0px)' }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease }}
                >
                  “{item.quote}”
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* attribution */}
        <motion.div
          key={`attr-${item.id}`}
          className="mt-10 flex flex-col gap-5 border-t border-inverse-foreground/10 pt-6 sm:flex-row sm:items-center sm:justify-between"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease, delay: 0.3 }}
        >
          <div className="flex items-center gap-4">
            {previewSrc && (
              <span className="h-14 w-14 shrink-0 overflow-hidden rounded-2xl border border-inverse-foreground/15 bg-inverse">
                <img
                  src={previewSrc}
                  alt=""
                  className="h-full w-full object-cover"
                  loading="lazy"
                  decoding="async"
                />
              </span>
            )}
            <div>
              <p className="text-xl font-semibold tracking-tight text-inverse-foreground">
                {item.project}
              </p>
              <p className="mt-0.5 text-sm text-inverse-foreground/55">
                Research support &amp; development client
              </p>
            </div>
          </div>

          {item.achievement && (
            <div className="flex items-center gap-3 rounded-2xl border border-accent-light/30 bg-accent/25 py-2 pr-4 pl-2 backdrop-blur">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-light text-sm font-bold text-inverse shadow-lg shadow-accent/40">
                {rankOf(item.achievement.placement)}
              </span>
              <div className="min-w-0">
                <p className="text-sm font-semibold text-inverse-foreground">
                  {item.achievement.placement}
                </p>
                <p className="text-xs text-inverse-foreground/60">{item.achievement.event}</p>
              </div>
            </div>
          )}
        </motion.div>

        <p className="mt-6 text-center text-[11px] tracking-[0.14em] text-inverse-foreground/35 uppercase sm:hidden">
          Swipe for more
        </p>
      </div>
    </div>
  )
}

function StageButton({
  label,
  onClick,
  pressed,
  children,
}: {
  label: string
  onClick: () => void
  pressed?: boolean
  children: ReactNode
}) {
  const reduced = useReducedMotion()
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={label}
      aria-pressed={pressed}
      whileHover={reduced ? undefined : { scale: 1.08 }}
      whileTap={reduced ? undefined : { scale: 0.9 }}
      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-inverse-foreground/15 bg-inverse-foreground/[0.04] text-inverse-foreground/85 backdrop-blur transition-colors hover:border-accent-light hover:bg-accent-light hover:text-inverse focus-visible:ring-2 focus-visible:ring-accent-light/50 focus-visible:outline-none"
    >
      {children}
    </motion.button>
  )
}

/* ------------------------------------------------------------------ */
/*  Story tabs with obvious progress                                    */
/* ------------------------------------------------------------------ */

function StoryTabs({
  activeIndex,
  onSelect,
  running,
}: {
  activeIndex: number
  onSelect: (i: number) => void
  running: boolean
}) {
  const reduced = useReducedMotion()
  return (
    <div
      role="tablist"
      aria-label="Choose a project story"
      className="mt-5 grid grid-cols-3 gap-2 sm:gap-4"
    >
      {projectFeedback.map((item, i) => {
        const active = i === activeIndex
        const done = i < activeIndex
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`feedback-tab-${item.id}`}
            aria-selected={active}
            aria-controls="feedback-stage-panel"
            onClick={() => onSelect(i)}
            className="group text-left focus-visible:outline-none"
          >
            <span className="block h-1.5 overflow-hidden rounded-full bg-inverse-foreground/12 group-focus-visible:ring-2 group-focus-visible:ring-accent-light/60">
              {active ? (
                <motion.span
                  key={`${item.id}-${running}`}
                  className="block h-full origin-left rounded-full bg-gradient-to-r from-accent-light to-inverse-foreground/90"
                  initial={{ scaleX: running && !reduced ? 0 : 1 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: running && !reduced ? AUTO_ADVANCE_MS / 1000 : 0.3,
                    ease: running && !reduced ? 'linear' : ease,
                  }}
                />
              ) : (
                <span
                  className={`block h-full rounded-full transition-colors ${
                    done ? 'bg-accent-light/50' : 'bg-transparent group-hover:bg-inverse-foreground/20'
                  }`}
                />
              )}
            </span>
            <span className="mt-3 flex items-baseline gap-2">
              <span
                className={`text-xs font-semibold tabular-nums transition-colors ${
                  active ? 'text-accent-light' : 'text-inverse-foreground/35'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span
                className={`truncate text-sm font-semibold transition-colors sm:text-base ${
                  active
                    ? 'text-inverse-foreground'
                    : 'text-inverse-foreground/50 group-hover:text-inverse-foreground/80'
                }`}
              >
                {item.project}
              </span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Infinite marquee of snippets                                        */
/* ------------------------------------------------------------------ */

function SnippetMarquee() {
  if (snippets.length === 0) return null
  return (
    <div
      className="relative mt-14 -mx-4 overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)] sm:-mx-8 lg:-mx-12"
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center gap-4 pr-4">
            {snippets.map((s, i) => (
              <span
                key={`${copy}-${i}`}
                className="flex items-center gap-3 rounded-full border border-inverse-foreground/10 bg-inverse-foreground/[0.04] py-2.5 pr-5 pl-2.5 whitespace-nowrap backdrop-blur"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-accent text-[13px] font-bold text-inverse-foreground">
                  “
                </span>
                <span className="text-base font-medium text-inverse-foreground/85 sm:text-lg">
                  {s.text}
                </span>
                <span className="text-xs font-semibold tracking-[0.12em] text-accent-light uppercase">
                  {projectFeedback.find((p) => p.id === s.id)?.project}
                </span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Awards                                                              */
/* ------------------------------------------------------------------ */

function Awards() {
  const reduced = useReducedMotion()
  const winners = projectFeedback.filter((p) => p.achievement)
  if (winners.length === 0) return null

  return (
    <div className="mt-10 grid gap-4 md:grid-cols-2">
      {winners.map((item, i) => {
        const a = item.achievement!
        const { previewSrc } = getPortfolioProjectMeta(item.id)
        return (
          <motion.article
            key={item.id}
            className="group relative overflow-hidden rounded-[1.5rem] border border-inverse-foreground/10 bg-inverse-2"
            initial={reduced ? false : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.7, ease, delay: i * 0.1 }}
          >
            {previewSrc && (
              <img
                src={previewSrc}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover opacity-15 grayscale transition-[opacity,transform,filter] duration-700 group-hover:scale-105 group-hover:opacity-35 group-hover:grayscale-0"
                loading="lazy"
                decoding="async"
              />
            )}
            <div
              className="absolute inset-0 bg-gradient-to-r from-inverse-2 via-inverse-2/90 to-inverse-2/30"
              aria-hidden="true"
            />
            <div className="relative flex items-center gap-5 p-6">
              <span className="bg-gradient-to-b from-accent-light to-accent bg-clip-text pb-1 text-[4rem] leading-none font-semibold tracking-[-0.06em] text-transparent sm:text-[5rem]">
                {rankOf(a.placement)}
              </span>
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-[0.14em] text-inverse-foreground/45 uppercase">
                  Place · {a.event}
                </p>
                <p className="mt-1 text-xl font-semibold tracking-tight text-inverse-foreground">
                  {item.project}
                </p>
                <p className="mt-0.5 text-sm text-inverse-foreground/60">{a.fairCategory}</p>
              </div>
            </div>
          </motion.article>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ */

export default function Feedback() {
  const reduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [hoverPaused, setHoverPaused] = useState(false)
  const [userPaused, setUserPaused] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const glowY = useTransform(scrollYProgress, [0, 1], ['-20%', '40%'])

  const goTo = useCallback((i: number, dir: number) => {
    setDirection(dir)
    setExpanded(false)
    setActiveIndex((i + projectFeedback.length) % projectFeedback.length)
  }, [])
  const goNext = useCallback(() => goTo(activeIndex + 1, 1), [activeIndex, goTo])
  const goPrev = useCallback(() => goTo(activeIndex - 1, -1), [activeIndex, goTo])

  const running = !reduced && !hoverPaused && !userPaused && !expanded

  useEffect(() => {
    if (!running) return
    const timer = window.setTimeout(goNext, AUTO_ADVANCE_MS)
    return () => window.clearTimeout(timer)
  }, [activeIndex, goNext, running])

  return (
    <section
      ref={sectionRef}
      id="feedback"
      className="relative overflow-hidden bg-inverse text-inverse-foreground"
      aria-labelledby="feedback-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_80%_60%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <motion.div
        className="pointer-events-none absolute -right-40 h-[560px] w-[560px] rounded-full bg-accent/30 blur-[120px]"
        style={reduced ? { top: 0 } : { top: glowY }}
        aria-hidden="true"
      />

      <div className="container-narrow relative section-padding">
        <EditorialHeader
          inverse
          index="07"
          label="Feedback"
          id="feedback-heading"
          title="In our clients’"
          highlight="own words."
          description="Real feedback from real projects — two of them placed 4th at science fairs."
        />

        <div
          className="mt-12"
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          onFocusCapture={() => setHoverPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
              setHoverPaused(false)
            }
          }}
        >
          <Stage
            item={projectFeedback[activeIndex]}
            index={activeIndex}
            direction={direction}
            onPrev={goPrev}
            onNext={goNext}
            running={running}
            onTogglePlay={() => setUserPaused((p) => !p)}
            expanded={expanded}
            onToggleExpanded={() => setExpanded((e) => !e)}
          />
          <StoryTabs
            activeIndex={activeIndex}
            onSelect={(i) => goTo(i, i >= activeIndex ? 1 : -1)}
            running={running}
          />
        </div>

        <SnippetMarquee />

        <Awards />

        {/* CTA */}
        <motion.div
          className="mt-14 flex flex-col items-start gap-6 border-t border-inverse-foreground/10 pt-10 md:flex-row md:items-center md:justify-between"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
        >
          <p className="max-w-xl text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
            Want a project that feels this clear?
          </p>
          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-accent-light px-6 py-3 text-sm font-semibold text-inverse-foreground transition-colors hover:bg-accent"
            >
              Start a project
              <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#portfolio"
              className="inline-flex items-center justify-center rounded-full border border-inverse-foreground/20 px-6 py-3 text-sm font-semibold text-inverse-foreground/90 transition-colors hover:border-inverse-foreground/50"
            >
              View our work
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
