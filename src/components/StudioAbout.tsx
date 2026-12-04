import {
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type PointerEvent,
  type ReactNode,
} from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion'
import EditorialHeader from './EditorialHeader'
import { brand } from '../data/brand'
import { portfolioProjects, projectFeedback } from '../data/content'
import {
  IconArrowRight,
  IconCheck,
  IconLayers,
  IconMessage,
  serviceIcons,
} from './Icons'

const ease = [0.22, 1, 0.36, 1] as const

const values: { title: string; description: string; icon: ComponentType<{ className?: string }> }[] = [
  {
    title: 'Honest scope',
    description: 'Clear deliverables and timelines before work begins, so there are no surprises.',
    icon: IconLayers,
  },
  {
    title: 'Direct communication',
    description: 'You speak with the people doing the work, not a middle layer.',
    icon: IconMessage,
  },
  {
    title: 'Work you can stand behind',
    description: 'Research and development output built with care, clarity, and integrity.',
    icon: IconCheck,
  },
]

/* ------------------------------------------------------------------ */
/*  Count-up                                                           */
/* ------------------------------------------------------------------ */

function Count({ to, decimals = 0 }: { to: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const reduced = useReducedMotion()
  const [v, setV] = useState(reduced ? to : 0)
  useEffect(() => {
    if (!inView || reduced) return
    const t0 = performance.now()
    let raf = 0
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / 1400)
      setV(to * (1 - Math.pow(1 - k, 4)))
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, reduced, to])
  return <span ref={ref}>{v.toFixed(decimals)}</span>
}

/* ------------------------------------------------------------------ */
/*  Draft → Final showcase                                             */
/* ------------------------------------------------------------------ */

function Bar({ w, className = 'bg-foreground/12' }: { w: string; className?: string }) {
  return <span className={`block h-2 rounded-full ${className}`} style={{ width: w }} />
}

function ResearchDraft() {
  return (
    <div className="h-full p-6 sm:p-7">
      <p className="font-mono text-[11px] text-muted">thesis_draft_v2.docx</p>
      <p className="mt-3 text-lg font-semibold text-foreground/70">
        Chapter 3 – <span className="underline decoration-red-400 decoration-wavy">Methodlogy</span>
      </p>
      <div className="mt-4 space-y-2.5">
        <Bar w="92%" />
        <div className="relative">
          <Bar w="78%" />
          <span className="absolute top-1/2 left-[8%] h-[2px] w-[40%] -rotate-1 bg-red-400/80" />
        </div>
        <Bar w="86%" />
        <Bar w="60%" />
      </div>
      <div className="mt-5 inline-flex max-w-[85%] items-start gap-2 rounded-lg border border-amber-300/60 bg-amber-50 px-3 py-2 text-[11px] leading-snug text-amber-900">
        <span className="mt-0.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-500" />
        Which design is used? Clarify sampling.
      </div>
      <div className="mt-4 space-y-2.5">
        <div className="relative">
          <Bar w="88%" />
          <span className="absolute top-1/2 left-[30%] h-[2px] w-[35%] rotate-1 bg-red-400/80" />
        </div>
        <Bar w="70%" />
      </div>
      <p className="mt-5 text-[11px] font-medium text-red-500/80">3 citations missing · format unclear</p>
    </div>
  )
}

function ResearchFinal() {
  return (
    <div className="h-full p-6 sm:p-7">
      <p className="font-mono text-[11px] text-accent">thesis_final.docx</p>
      <p className="mt-3 text-lg font-semibold text-foreground">Chapter 3 · Methodology</p>
      <div className="mt-4 space-y-2.5">
        <Bar w="94%" className="bg-foreground/15" />
        <Bar w="90%" className="bg-foreground/15" />
        <Bar w="96%" className="bg-foreground/15" />
        <Bar w="72%" className="bg-foreground/15" />
      </div>
      <p className="mt-5 text-[13px] font-semibold text-foreground">3.1 Research Design</p>
      <div className="mt-2.5 space-y-2.5">
        <Bar w="92%" className="bg-foreground/15" />
        <Bar w="84%" className="bg-foreground/15" />
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {['APA 7 formatted', 'Methodology aligned', 'Ready to submit'].map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1 rounded-full bg-accent-muted px-2.5 py-1 text-[11px] font-semibold text-accent"
          >
            <IconCheck className="h-3 w-3" />
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

function DevDraft() {
  return (
    <div className="h-full p-6 sm:p-7">
      <p className="font-mono text-[11px] text-muted">wireframe_sketch.png</p>
      <div className="mt-3 flex items-center justify-between rounded-lg border-2 border-dashed border-foreground/20 px-3 py-2">
        <span className="font-mono text-[11px] text-foreground/50">LOGO</span>
        <span className="font-mono text-[11px] text-foreground/40">menu ??</span>
      </div>
      <div className="relative mt-3 h-24 rounded-lg border-2 border-dashed border-foreground/20">
        <svg className="absolute inset-0 h-full w-full text-foreground/15" preserveAspectRatio="none" viewBox="0 0 100 100" aria-hidden="true">
          <line x1="0" y1="0" x2="100" y2="100" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
          <line x1="100" y1="0" x2="0" y2="100" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" />
        </svg>
        <span className="absolute bottom-2 left-3 font-mono text-[10px] text-foreground/40">hero img here</span>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[0, 1, 2].map((i) => (
          <div key={i} className="h-14 rounded-lg border-2 border-dashed border-foreground/20" />
        ))}
      </div>
      <p className="mt-4 font-mono text-[11px] text-red-500/80">// TODO: booking? payments? login?</p>
    </div>
  )
}

function DevFinal() {
  return (
    <div className="h-full p-6 sm:p-7">
      <p className="font-mono text-[11px] text-accent">yourbusiness.com</p>
      <div className="mt-3 flex items-center justify-between rounded-lg bg-inverse px-3 py-2">
        <span className="text-[11px] font-bold text-inverse-foreground">Brand</span>
        <span className="flex gap-2">
          <Bar w="1.5rem" className="bg-inverse-foreground/30" />
          <Bar w="1.5rem" className="bg-inverse-foreground/30" />
          <Bar w="2.25rem" className="bg-accent-light" />
        </span>
      </div>
      <div className="mt-3 flex h-24 flex-col justify-center gap-2 rounded-lg bg-gradient-to-br from-accent to-accent-light px-4">
        <Bar w="60%" className="bg-white/90" />
        <Bar w="40%" className="bg-white/50" />
        <span className="mt-1 h-4 w-16 rounded-full bg-white" />
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {[38, 62, 48].map((h, i) => (
          <div key={i} className="flex h-14 items-end gap-1 rounded-lg border border-border bg-surface p-2">
            <span className="w-full rounded-sm bg-accent/70" style={{ height: `${h}%` }} />
            <span className="w-full rounded-sm bg-accent-light/50" style={{ height: `${h + 25}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        {['Responsive', 'Fast', 'Live'].map((t) => (
          <span
            key={t}
            className="inline-flex items-center gap-1 rounded-full bg-accent-muted px-2.5 py-1 text-[11px] font-semibold text-accent"
          >
            <IconCheck className="h-3 w-3" />
            {t}
          </span>
        ))}
      </div>
    </div>
  )
}

const stories = [
  { key: 'research', label: 'Research', icon: serviceIcons.research, Draft: ResearchDraft, Final: ResearchFinal },
  { key: 'dev', label: 'Development', icon: serviceIcons.web, Draft: DevDraft, Final: DevFinal },
] as const

const HOLD = 2600 // ms on each state

function Showcase() {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-10% 0px' })
  const [story, setStory] = useState(0)
  const [final, setFinal] = useState(Boolean(reduced))
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (reduced || !inView || paused) return
    const t = setTimeout(() => {
      if (!final) setFinal(true)
      else {
        setFinal(false)
        setStory((s) => (s + 1) % stories.length)
      }
    }, final ? HOLD + 600 : HOLD)
    return () => clearTimeout(t)
  }, [final, inView, paused, reduced])

  const s = stories[story]

  return (
    <div
      ref={ref}
      className="relative"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {/* glow */}
      <div
        className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-[radial-gradient(ellipse_at_60%_40%,rgba(30,92,69,0.18),transparent_70%)] blur-2xl"
        aria-hidden="true"
      />

      {/* tabs */}
      <div className="mb-3 flex items-center justify-between gap-3">
        <div className="inline-flex rounded-full border border-border bg-elevated p-1" role="tablist" aria-label="Example">
          {stories.map((st, i) => (
            <button
              key={st.key}
              type="button"
              role="tab"
              aria-selected={i === story}
              onClick={() => {
                setStory(i)
                setFinal(false)
              }}
              className={`relative inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none ${
                i === story ? 'text-inverse-foreground' : 'text-muted hover:text-foreground'
              }`}
            >
              {i === story && (
                <motion.span
                  layoutId="about-tab"
                  className="absolute inset-0 rounded-full bg-accent"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}
              <st.icon className="relative h-3.5 w-3.5" />
              <span className="relative">{st.label}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setFinal((f) => !f)}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-elevated px-3 py-1.5 text-xs font-semibold text-foreground transition-colors hover:border-accent/40 focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
          aria-pressed={final}
        >
          <span className={final ? 'text-muted' : 'text-foreground'}>Draft</span>
          <span className="relative h-4 w-7 rounded-full bg-border">
            <motion.span
              className="absolute top-0.5 h-3 w-3 rounded-full bg-accent"
              animate={{ left: final ? 14 : 2 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
            />
          </span>
          <span className={final ? 'text-accent' : 'text-muted'}>Final</span>
        </button>
      </div>

      {/* stage */}
      <div className="relative aspect-[5/4] overflow-hidden rounded-[1.5rem] border border-border bg-elevated shadow-[0_40px_80px_-50px_rgba(20,20,20,0.5)] sm:aspect-[3/2]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={s.key}
            className="absolute inset-0"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4, ease }}
          >
            {/* draft layer */}
            <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_27px,rgba(20,20,20,0.035)_28px)]">
              <s.Draft />
            </div>
            {/* final layer, wiped in left → right */}
            <motion.div
              className="absolute inset-0 bg-elevated"
              initial={false}
              animate={{ clipPath: final ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
              transition={{ duration: reduced ? 0 : 1.1, ease: [0.65, 0, 0.35, 1] }}
            >
              <s.Final />
            </motion.div>
            {/* scan line riding the wipe edge */}
            {!reduced && (
              <motion.div
                className="pointer-events-none absolute inset-y-0 w-px bg-accent-light shadow-[0_0_18px_4px_rgba(42,122,92,0.45)]"
                initial={false}
                animate={{ left: final ? '100%' : '0%', opacity: [0, 1, 1, 0] }}
                transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
                aria-hidden="true"
              />
            )}
          </motion.div>
        </AnimatePresence>

        {/* status pill */}
        <div className="absolute right-4 bottom-4 z-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={final ? 'final' : 'draft'}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold shadow-sm ${
                final ? 'bg-accent text-inverse-foreground' : 'bg-inverse text-inverse-foreground/80'
              }`}
              initial={{ opacity: 0, y: 6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -6, scale: 0.95 }}
              transition={{ duration: 0.3, ease }}
            >
              <span className={`h-1.5 w-1.5 rounded-full ${final ? 'bg-inverse-foreground' : 'animate-pulse bg-amber-400'}`} />
              {final ? 'Debugged · ready' : 'Draft · needs work'}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}


/* ------------------------------------------------------------------ */
/*  Bento tile: entrance, gentle 3D tilt and a pointer spotlight       */
/* ------------------------------------------------------------------ */

function Tile({
  children,
  className = '',
  delay = 0,
  dark = false,
  glow = 'rgba(30,92,69,0.08)',
}: {
  children: ReactNode
  className?: string
  delay?: number
  dark?: boolean
  glow?: string
}) {
  const reduced = useReducedMotion()
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const rotateX = useSpring(rx, { stiffness: 200, damping: 20 })
  const rotateY = useSpring(ry, { stiffness: 200, damping: 20 })

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    e.currentTarget.style.setProperty('--mx', `${px * 100}%`)
    e.currentTarget.style.setProperty('--my', `${py * 100}%`)
    if (reduced || e.pointerType !== 'mouse') return
    ry.set((px - 0.5) * 5)
    rx.set(-(py - 0.5) * 5)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <motion.div
      className={`[perspective:1200px] ${className}`}
      initial={reduced ? false : { opacity: 0, y: 40, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
    >
      <motion.div
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        className={`group relative h-full overflow-hidden rounded-[1.75rem] border transition-shadow duration-500 ${
          dark
            ? 'border-inverse bg-inverse text-inverse-foreground shadow-[0_40px_90px_-50px_rgba(20,20,20,0.9)]'
            : 'border-border bg-elevated text-foreground shadow-[0_14px_40px_-30px_rgba(20,20,20,0.35)] hover:shadow-[0_30px_70px_-40px_rgba(30,92,69,0.45)]'
        }`}
      >
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: `radial-gradient(500px circle at var(--mx,50%) var(--my,50%), ${glow}, transparent 60%)` }}
          aria-hidden="true"
        />
        <div className="relative z-10 h-full">{children}</div>
      </motion.div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Animated pieces                                                    */
/* ------------------------------------------------------------------ */

function Aurora() {
  const reduced = useReducedMotion()
  const blobs = [
    { c: 'bg-accent/60', s: 'h-72 w-72', pos: '-top-20 -left-16', x: [0, 60, -20, 0], y: [0, 40, 70, 0], d: 16 },
    { c: 'bg-accent-light/40', s: 'h-64 w-64', pos: 'top-1/3 -right-20', x: [0, -70, -20, 0], y: [0, 30, -40, 0], d: 19 },
    { c: 'bg-accent/40', s: 'h-56 w-56', pos: '-bottom-24 left-1/3', x: [0, 40, 80, 0], y: [0, -40, 10, 0], d: 22 },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {blobs.map((b, i) => (
        <motion.span
          key={i}
          className={`absolute rounded-full blur-[80px] ${b.c} ${b.s} ${b.pos}`}
          animate={reduced ? undefined : { x: b.x, y: b.y }}
          transition={{ duration: b.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <div
        className="absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_30%_20%,black,transparent_75%)]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
    </div>
  )
}

function RisingWords({ text, className = '', delay = 0 }: { text: string; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return (
    <>
      {text.split(' ').map((w, i) => (
        <span key={`${w}-${i}`} className="-mb-[0.2em] mr-[0.25em] inline-block overflow-hidden pt-[0.04em] pb-[0.2em] align-bottom">
          <motion.span
            className={`inline-block ${className}`}
            initial={reduced ? false : { y: '110%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease, delay: delay + i * 0.05 }}
          >
            {w}
          </motion.span>
          {' '}
        </span>
      ))}
    </>
  )
}

function RatingRing({ value }: { value: number }) {
  const reduced = useReducedMotion()
  const R = 34
  const C = 2 * Math.PI * R
  return (
    <div className="relative h-24 w-24 shrink-0">
      <svg viewBox="0 0 80 80" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="40" cy="40" r={R} fill="none" stroke="var(--theme-border, #e8e6e3)" strokeWidth="5" />
        <motion.circle
          cx="40"
          cy="40"
          r={R}
          fill="none"
          stroke="url(#about-ring)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={C}
          initial={{ strokeDashoffset: reduced ? C * (1 - value / 5) : C }}
          whileInView={{ strokeDashoffset: C * (1 - value / 5) }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease, delay: 0.2 }}
        />
        <defs>
          <linearGradient id="about-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2a7a5c" />
            <stop offset="100%" stopColor="#1e5c45" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl leading-none font-semibold tracking-tight text-foreground tabular-nums">
          <Count to={value} decimals={1} />
        </span>
        <span className="mt-0.5 text-[10px] font-medium text-muted">of 5</span>
      </div>
    </div>
  )
}

function Principles() {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { margin: '-10% 0px' })
  const [i, setI] = useState(0)
  const [paused, setPaused] = useState(false)
  const DURATION = 4200

  useEffect(() => {
    if (reduced || !inView || paused) return
    const t = setTimeout(() => setI((n) => (n + 1) % values.length), DURATION)
    return () => clearTimeout(t)
  }, [i, inView, paused, reduced])

  const v = values[i]
  return (
    <div
      ref={ref}
      className="flex h-full flex-col p-7 sm:p-9"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      <p className="type-eyebrow text-accent">How we work</p>
      <div className="relative mt-6 min-h-[9.5rem] flex-1 sm:min-h-[8rem]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={v.title}
            className="flex gap-5"
            initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -14, filter: 'blur(6px)' }}
            transition={{ duration: 0.5, ease }}
          >
            <motion.span
              className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-accent text-inverse-foreground shadow-lg shadow-accent/25"
              initial={{ rotate: -14, scale: 0.8 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 16 }}
            >
              <v.icon className="h-6 w-6" />
            </motion.span>
            <div>
              <h3 className="text-[clamp(1.4rem,2.4vw,2rem)] leading-tight font-semibold tracking-[-0.025em] text-foreground">
                {v.title}
              </h3>
              <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                {v.description}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* story-style progress tabs */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        {values.map((val, n) => (
          <button
            key={val.title}
            type="button"
            onClick={() => setI(n)}
            className="group/tab text-left focus-visible:outline-none"
            aria-label={val.title}
            aria-current={n === i}
          >
            <span className="block h-1 overflow-hidden rounded-full bg-border group-focus-visible/tab:ring-2 group-focus-visible/tab:ring-accent/40">
              <motion.span
                key={`${n}-${i}-${paused}`}
                className="block h-full origin-left rounded-full bg-accent"
                initial={{ scaleX: n < i ? 1 : 0 }}
                animate={{ scaleX: n < i ? 1 : n === i ? 1 : 0 }}
                transition={{ duration: n === i && !paused && !reduced ? DURATION / 1000 : 0, ease: 'linear' }}
              />
            </span>
            <span className={`mt-2 block truncate text-xs font-semibold transition-colors ${n === i ? 'text-foreground' : 'text-muted group-hover/tab:text-foreground'}`}>
              {val.title}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

function AudienceMarquee() {
  const reduced = useReducedMotion()
  const items = [
    'Thesis writers',
    'Capstone teams',
    'Graduate researchers',
    'Startups',
    'Small businesses',
    'Organizations',
    'Faculty & schools',
    'Founders',
  ]
  const row = (offset: number, dir: 1 | -1) => (
    <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <motion.div
        className="flex shrink-0 gap-2 pr-2"
        animate={reduced ? undefined : { x: dir === 1 ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      >
        {[...items.slice(offset), ...items.slice(0, offset), ...items.slice(offset), ...items.slice(0, offset)].map((t, i) => (
          <span
            key={i}
            className="shrink-0 rounded-full border border-accent/15 bg-elevated px-3 py-1.5 text-xs font-medium whitespace-nowrap text-foreground/80"
          >
            {t}
          </span>
        ))}
      </motion.div>
    </div>
  )
  return (
    <div className="space-y-2">
      {row(0, 1)}
      {row(4, -1)}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function StudioAbout() {
  const placements = projectFeedback.filter((f) => f.achievement).length
  const rating =
    projectFeedback.reduce((s, f) => s + f.rating, 0) / Math.max(projectFeedback.length, 1)
  const ResearchIcon = serviceIcons.research
  const WebIcon = serviceIcons.web

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-clip border-t border-border bg-surface"
    >
      <div
        className="absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_55%_35%_at_10%_0%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="container-narrow relative section-padding">
        <EditorialHeader
          index="01"
          label="About"
          id="about-heading"
          title="We turn rough drafts"
          highlight="into real outcomes."
          aside={
            <span className="type-label hidden text-[11px] sm:inline">
              {brand.fullName} · Research &amp; Development
            </span>
          }
        />

        <div className="mt-12 grid gap-4 sm:mt-16 lg:grid-cols-12 lg:gap-5">
          {/* A · who we are (dark, aurora) */}
          <Tile dark className="lg:col-span-7 lg:row-span-2" glow="rgba(42,122,92,0.25)">
            <Aurora />
            <div className="relative flex h-full flex-col p-7 sm:p-10">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full border border-inverse-foreground/15 bg-inverse-foreground/[0.06] px-3 py-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase backdrop-blur">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-light opacity-70" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-light" />
                  </span>
                  Who we are
                </span>
                <span className="font-mono text-[11px] text-inverse-foreground/45">est. dNd</span>
              </div>

              <h3 className="mt-10 text-[clamp(1.9rem,3.6vw,3.25rem)] leading-[1.05] font-semibold tracking-[-0.035em] sm:mt-14">
                <RisingWords text="A research &" />{' '}
                <RisingWords text="development studio" delay={0.15} />{' '}
                <RisingWords
                  text="built on one idea."
                  delay={0.3}
                  className="-mb-[0.15em] bg-gradient-to-r from-accent-light to-inverse-foreground bg-clip-text pb-[0.15em] text-transparent"
                />
              </h3>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-inverse-foreground/70 sm:text-lg">
                <span className="font-semibold text-inverse-foreground">Draft</span> is where your idea
                starts. <span className="font-semibold text-inverse-foreground">Debug</span> is how we get
                it right. We help people move from rough ideas and early drafts to polished work they can
                actually use — a research paper or a software product.
              </p>

              <div className="mt-auto grid gap-3 pt-10 sm:grid-cols-2">
                {[
                  { icon: ResearchIcon, k: 'Draft', t: 'Research Support', d: 'Editing, methodology, formatting' },
                  { icon: WebIcon, k: 'Debug', t: 'Development', d: 'Web, mobile, UI/UX, systems' },
                ].map((d, i) => (
                  <motion.div
                    key={d.t}
                    className="group/div flex items-center gap-3.5 rounded-2xl border border-inverse-foreground/12 bg-inverse-foreground/[0.05] p-4 backdrop-blur transition-colors hover:border-accent-light/40 hover:bg-inverse-foreground/[0.08]"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, ease, delay: 0.5 + i * 0.12 }}
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-light text-inverse transition-transform duration-500 group-hover/div:-rotate-6">
                      <d.icon className="h-5 w-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] tracking-[0.12em] text-accent-light uppercase">
                        {d.k}
                      </span>
                      <span className="block text-sm font-semibold">{d.t}</span>
                      <span className="block truncate text-xs text-inverse-foreground/55">{d.d}</span>
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </Tile>

          {/* B · numbers */}
          <Tile className="lg:col-span-5" delay={0.08}>
            <div className="flex h-full flex-col p-7 sm:p-8">
              <p className="type-eyebrow text-accent">Track record</p>
              <div className="mt-6 flex items-center gap-6">
                <RatingRing value={rating} />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-foreground">Average client rating</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    From students, researchers, and businesses we have worked with.
                  </p>
                </div>
              </div>
              <dl className="mt-auto grid grid-cols-2 gap-3 pt-6">
                {[
                  { n: portfolioProjects.length, label: 'Projects delivered' },
                  { n: placements, label: 'Award placements' },
                ].map((s) => (
                  <div key={s.label} className="rounded-2xl bg-surface p-4">
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-[clamp(1.8rem,3vw,2.4rem)] leading-none font-semibold tracking-tight text-foreground tabular-nums">
                      <Count to={s.n} />
                      <span className="text-accent">+</span>
                    </dd>
                    <p className="mt-2 text-[11px] font-semibold tracking-[0.08em] text-muted uppercase">
                      {s.label}
                    </p>
                  </div>
                ))}
              </dl>
            </div>
          </Tile>

          {/* C · who we help */}
          <Tile className="lg:col-span-5" delay={0.16}>
            <div className="flex h-full flex-col justify-between gap-6 bg-accent-muted/60 p-7 sm:p-8">
              <div>
                <p className="type-eyebrow text-accent">Who we help</p>
                <p className="mt-3 text-lg leading-snug font-semibold tracking-tight text-foreground">
                  Anyone with a draft that deserves to be finished.
                </p>
              </div>
              <AudienceMarquee />
            </div>
          </Tile>

          {/* D · Draft → Final showcase */}
          <Tile className="lg:col-span-7" delay={0.05}>
            <div className="p-5 sm:p-7">
              <div className="mb-4 flex items-end justify-between gap-4">
                <div>
                  <p className="type-eyebrow text-accent">What we actually do</p>
                  <p className="mt-2 text-lg font-semibold tracking-tight text-foreground">
                    Watch a draft become the final version.
                  </p>
                </div>
              </div>
              <Showcase />
            </div>
          </Tile>

          {/* E · mission & vision */}
          <div className="grid gap-4 lg:col-span-5 lg:gap-5">
            {[brand.mission, brand.vision].map((item, i) => (
              <Tile key={item.label} delay={0.1 + i * 0.1} dark={i === 0} glow={i === 0 ? 'rgba(42,122,92,0.3)' : undefined}>
                <div className="relative flex h-full flex-col p-7 sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className={`type-eyebrow ${i === 0 ? 'text-accent-light' : 'text-accent'}`}>
                      {item.label}
                    </span>
                    <motion.span
                      className={`h-px flex-1 origin-left ${i === 0 ? 'bg-inverse-foreground/15' : 'bg-border'}`}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, ease, delay: 0.3 }}
                    />
                  </div>
                  <h3 className="mt-5 text-[clamp(1.4rem,2.2vw,1.9rem)] leading-[1.12] font-semibold tracking-[-0.025em]">
                    <RisingWords text={item.headline} delay={0.15} />
                  </h3>
                  <p className={`mt-3 text-sm leading-relaxed ${i === 0 ? 'text-inverse-foreground/65' : 'text-muted'}`}>
                    {item.description}
                  </p>
                </div>
              </Tile>
            ))}
          </div>

          {/* F · principles (auto-cycling) */}
          <Tile className="lg:col-span-8" delay={0.05}>
            <Principles />
          </Tile>

          {/* G · CTA */}
          <Tile className="lg:col-span-4" delay={0.12} dark glow="rgba(42,122,92,0.35)">
            <a
              href="#contact"
              className="group/cta relative flex h-full min-h-[14rem] flex-col justify-between overflow-hidden bg-gradient-to-br from-accent to-accent-light/80 p-7 text-inverse-foreground focus-visible:outline-none sm:p-8"
            >
              <motion.span
                className="pointer-events-none absolute -right-10 -bottom-10 h-48 w-48 rounded-full border border-inverse-foreground/20"
                animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.2, 0.6] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                aria-hidden="true"
              />
              <motion.span
                className="pointer-events-none absolute -right-4 -bottom-4 h-28 w-28 rounded-full border border-inverse-foreground/25"
                animate={{ scale: [1, 1.2, 1], opacity: [0.7, 0.25, 0.7] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                aria-hidden="true"
              />
              <span className="type-eyebrow text-inverse-foreground/75">Have a draft?</span>
              <span>
                <span className="block text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.1] font-semibold tracking-[-0.025em]">
                  Let's debug it together.
                </span>
                <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-inverse-foreground px-5 py-2.5 text-sm font-semibold text-inverse transition-transform group-hover/cta:scale-[1.04] group-focus-visible/cta:ring-2 group-focus-visible/cta:ring-inverse-foreground/60">
                  Get in touch
                  <IconArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
                </span>
              </span>
            </a>
          </Tile>
        </div>
      </div>
    </section>
  )
}
