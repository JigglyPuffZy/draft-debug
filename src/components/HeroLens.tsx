import {
  useEffect,
  useRef,
  useState,
  type PointerEvent,
  type ReactNode,
} from 'react'
import {
  animate,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'

/* ------------------------------------------------------------------ */
/*  Draft layer — a manuscript with tracked changes                    */
/* ------------------------------------------------------------------ */

function Del({ children }: { children: string }) {
  return (
    <del className="text-muted/60 decoration-red-400/70 decoration-[1.5px]">
      {children}
    </del>
  )
}

function Ins({ children }: { children: string }) {
  return (
    <ins className="rounded-[3px] bg-accent-muted px-0.5 font-medium text-accent no-underline">
      {children}
    </ins>
  )
}

function MarginNote({
  author,
  children,
  resolved = false,
}: {
  author: string
  children: string
  resolved?: boolean
}) {
  return (
    <div
      className={`rounded-lg border p-2.5 shadow-sm ${
        resolved
          ? 'border-border/70 bg-elevated-2/70'
          : 'border-accent/20 bg-elevated'
      }`}
    >
      <div className="flex items-center gap-1.5">
        <span className="flex h-4 w-4 items-center justify-center rounded-full bg-accent text-[8px] font-bold text-inverse-foreground">
          {author}
        </span>
        <span className="text-[10px] font-semibold text-foreground/80">
          {resolved ? 'Resolved' : 'Comment'}
        </span>
      </div>
      <p
        className={`mt-1.5 text-[10.5px] leading-snug ${
          resolved ? 'text-muted/70 line-through' : 'text-muted'
        }`}
      >
        {children}
      </p>
    </div>
  )
}

function DraftLayer() {
  return (
    <div className="absolute inset-0 grid grid-cols-1 gap-6 bg-elevated p-5 sm:p-7 md:grid-cols-[1fr_11rem]">
      <div className="min-w-0">
        <p className="type-eyebrow text-accent">Chapter 3 · Methodology</p>
        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-foreground sm:text-xl">
          Research Design and Data Collection
        </h3>

        <div className="mt-4 space-y-3 text-[12.5px] leading-[1.75] text-foreground/75 sm:text-[13px]">
          <p>
            This study <Del>will try to use</Del> <Ins>employs</Ins> a
            descriptive–correlational design to <Del>look at</Del>{' '}
            <Ins>examine</Ins> the relationship between heat exposure and
            reported symptoms among senior high students.
          </p>
          <p>
            Respondents were selected through <Ins>stratified random</Ins>{' '}
            sampling <Del>from some schools</Del> across four public schools,
            yielding a final sample of <Ins>n = 312</Ins>.
          </p>
          <p className="hidden sm:block">
            Data were gathered using a validated questionnaire <Ins>(α = .87)</Ins>{' '}
            and analysed with Pearson’s <i>r</i> <Del>and stuff</Del>.
          </p>
        </div>
      </div>

      <aside className="hidden flex-col gap-2.5 pt-7 md:flex">
        <MarginNote author="J">Clarify the sampling frame and final n.</MarginNote>
        <MarginNote author="R">Report reliability of the instrument.</MarginNote>
        <MarginNote author="J" resolved>
          APA 7 — use “et al.” after first citation.
        </MarginNote>
      </aside>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Debug layer — the same page, seen as a build                       */
/* ------------------------------------------------------------------ */

const k = 'text-inverse-foreground/40'
const s = 'text-accent-light'
const f = 'text-inverse-foreground/85'
const c = 'text-inverse-foreground/30 italic'

function DebugLayer() {
  const lines: ReactNode[] = [
    <span key="l1" className={c}>// chapter 3 · methodology → shipped as product</span>,
    <>
      <span className={k}>import</span> <span className={f}>{'{ design, build }'}</span>{' '}
      <span className={k}>from</span> <span className={s}>'@dnd/studio'</span>
    </>,
    <> </>,
    <>
      <span className={k}>const</span> <span className={f}>study</span>{' '}
      <span className={k}>=</span> <span className={f}>design</span>
      <span className={k}>({'{'}</span>
    </>,
    <>
      {'  '}
      <span className={f}>method</span>
      <span className={k}>:</span> <span className={s}>'descriptive-correlational'</span>
      <span className={k}>,</span>
    </>,
    <>
      {'  '}
      <span className={f}>sample</span>
      <span className={k}>:</span> <span className={f}>stratified</span>
      <span className={k}>(</span>
      <span className={s}>312</span>
      <span className={k}>),</span>
    </>,
    <span key="l7" className={k}>{'})'}</span>,
    <> </>,
    <>
      <span className={k}>export const</span> <span className={f}>app</span>{' '}
      <span className={k}>=</span> <span className={f}>build</span>
      <span className={k}>(</span>
      <span className={f}>study</span>
      <span className={k}>, {'{'}</span>{' '}
      <span className={f}>platforms</span>
      <span className={k}>:</span> <span className={s}>['web', 'ios']</span>{' '}
      <span className={k}>{'})'}</span>
    </>,
  ]

  return (
    <div className="absolute inset-0 grid grid-cols-1 gap-6 bg-inverse p-5 font-mono sm:p-7 md:grid-cols-[1fr_11rem]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(42,122,92,0.22),transparent_55%)]"
        aria-hidden="true"
      />
      <div className="relative min-w-0">
        <p className="text-[11px] font-semibold tracking-[0.14em] text-accent-light uppercase">
          src / methodology.ts
        </p>
        <div className="mt-4 space-y-[0.32rem] text-[11px] leading-[1.6] sm:text-[12px]">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-4 whitespace-pre">
              <span className="w-4 shrink-0 text-right text-inverse-foreground/20">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 truncate">{line}</span>
            </div>
          ))}
        </div>
      </div>

      <aside className="relative hidden flex-col gap-2 pt-7 text-[10.5px] md:flex">
        {[
          ['✓', '48 tests passed'],
          ['✓', 'a11y audit · 100'],
          ['✓', 'citations linted'],
          ['→', 'deployed to prod'],
        ].map(([icon, label]) => (
          <div
            key={label}
            className="flex items-center gap-2 rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-2 text-inverse-foreground/75"
          >
            <span className="text-accent-light">{icon}</span>
            {label}
          </div>
        ))}
      </aside>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  The lens                                                           */
/* ------------------------------------------------------------------ */

const ORBIT_X = [74, 58, 30, 18, 38, 62, 74]
const ORBIT_Y = [38, 70, 64, 36, 22, 30, 38]

export default function HeroLens() {
  const reduced = useReducedMotion()
  const surfaceRef = useRef<HTMLDivElement>(null)
  const resumeTimer = useRef<number | null>(null)
  const [engaged, setEngaged] = useState(false)

  const mx = useMotionValue(ORBIT_X[0])
  const my = useMotionValue(ORBIT_Y[0])
  const radius = useMotionValue(84)

  const sx = useSpring(mx, { stiffness: 170, damping: 22, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 170, damping: 22, mass: 0.6 })
  const sr = useSpring(radius, { stiffness: 220, damping: 20 })

  const clipPath = useMotionTemplate`circle(${sr}px at ${sx}% ${sy}%)`
  const ringLeft = useMotionTemplate`${sx}%`
  const ringTop = useMotionTemplate`${sy}%`
  const ringSize = useTransform(sr, (r) => r * 2)

  // Idle orbit — keeps the lens alive when nobody is steering it.
  useEffect(() => {
    if (reduced || engaged) return
    const opts = {
      duration: 16,
      repeat: Infinity,
      ease: 'easeInOut' as const,
    }
    const ax = animate(mx, ORBIT_X, opts)
    const ay = animate(my, ORBIT_Y, opts)
    return () => {
      ax.stop()
      ay.stop()
    }
  }, [reduced, engaged, mx, my])

  useEffect(
    () => () => {
      if (resumeTimer.current) window.clearTimeout(resumeTimer.current)
    },
    [],
  )

  // Lens size follows the card size, so it never swallows a small page.
  const baseRadius = useRef(84)
  useEffect(() => {
    const el = surfaceRef.current
    if (!el) return
    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect
      const next = Math.round(
        Math.min(70, Math.max(36, Math.min(height * 0.22, width * 0.12))),
      )
      if (radius.get() === baseRadius.current) radius.set(next)
      baseRadius.current = next
    })
    ro.observe(el)
    return () => ro.disconnect()
  }, [radius])

  const steer = (e: PointerEvent<HTMLDivElement>) => {
    const rect = surfaceRef.current?.getBoundingClientRect()
    if (!rect) return
    mx.set(((e.clientX - rect.left) / rect.width) * 100)
    my.set(((e.clientY - rect.top) / rect.height) * 100)
  }

  const engage = (e: PointerEvent<HTMLDivElement>) => {
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current)
    setEngaged(true)
    radius.set(baseRadius.current * (e.pointerType === 'mouse' ? 1.2 : 1.1))
    steer(e)
  }

  const release = (delay: number) => {
    radius.set(baseRadius.current)
    if (resumeTimer.current) window.clearTimeout(resumeTimer.current)
    resumeTimer.current = window.setTimeout(() => setEngaged(false), delay)
  }

  return (
    <div className="relative flex min-h-0 flex-1 flex-col">
      {/* soft glow behind the card */}
      <div
        className="pointer-events-none absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-accent/15 via-accent/5 to-transparent blur-2xl"
        aria-hidden="true"
      />

      <figure
        className="relative flex min-h-0 flex-1 flex-col overflow-hidden rounded-2xl border border-border/80 bg-elevated shadow-[0_30px_80px_-30px_rgba(20,20,20,0.35)]"
        aria-label="Interactive preview: a research manuscript that reveals its code when you move over it"
      >
        {/* window chrome */}
        <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border/70 bg-elevated-2/60 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
            </div>
            <span className="truncate text-[11px] font-medium text-muted">
              thesis_final_v7.docx
            </span>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent/20 bg-accent-muted/70 px-2.5 py-0.5 text-[10px] font-semibold text-accent">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
            </span>
            <span className="hidden sm:inline">Move to debug</span>
            <span className="sm:hidden">Drag to debug</span>
          </span>
        </div>

        {/* the page */}
        <div
          ref={surfaceRef}
          className="relative min-h-0 flex-1 cursor-none touch-pan-y overflow-hidden select-none"
          onPointerEnter={(e) => e.pointerType === 'mouse' && engage(e)}
          onPointerMove={(e) => {
            if (e.pointerType === 'mouse' || e.buttons) {
              if (!engaged) engage(e)
              else steer(e)
            }
          }}
          onPointerDown={(e) => {
            engage(e)
            radius.set(baseRadius.current * 1.5)
          }}
          onPointerUp={(e) =>
            e.pointerType === 'mouse'
              ? radius.set(baseRadius.current * 1.2)
              : release(2200)
          }
          onPointerLeave={(e) => e.pointerType === 'mouse' && release(900)}
          onPointerCancel={() => release(2200)}
        >
          <DraftLayer />

          <motion.div
            className="absolute inset-0"
            style={{ clipPath, WebkitClipPath: clipPath }}
            aria-hidden="true"
          >
            <DebugLayer />
          </motion.div>

          {/* lens ring */}
          <motion.div
            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: ringLeft, top: ringTop, width: ringSize, height: ringSize }}
            aria-hidden="true"
          >
            <div className="absolute inset-0 rounded-full border-2 border-accent-light/80 shadow-[0_0_0_6px_rgba(42,122,92,0.12),0_18px_40px_-10px_rgba(20,20,20,0.45)]" />
            <div className="absolute top-1/2 left-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-light" />
            <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-2 py-0.5 text-[9px] font-semibold tracking-[0.14em] whitespace-nowrap text-inverse-foreground uppercase shadow-md">
              debug view
            </span>
          </motion.div>
        </div>
      </figure>
    </div>
  )
}
