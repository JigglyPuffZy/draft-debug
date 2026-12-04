import type { JSX } from 'react'
import { motion, useReducedMotion, type Transition } from 'framer-motion'

/**
 * Small animated mockups shown inside the dark Services detail card —
 * one per service, so the visitor "sees" the service before reading it.
 * Everything is divs/SVG + framer-motion, theme colours only.
 */

type Id = 'research' | 'web' | 'mobile' | 'uiux' | 'custom'

const loop = (duration: number, delay = 0): Transition => ({
  duration,
  delay,
  repeat: Infinity,
  repeatType: 'reverse',
  repeatDelay: 1.4,
  ease: [0.22, 1, 0.36, 1],
})

/* ------------------------------------------------------------------ */
/*  Research — a page getting edited                                    */
/* ------------------------------------------------------------------ */

function ResearchArt({ still }: { still: boolean }) {
  return (
    <div className="relative mx-auto h-full w-full max-w-[19rem]">
      <div className="absolute inset-x-6 top-3 bottom-0 rounded-t-xl bg-elevated p-4 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.6)]">
        <div className="h-2 w-16 rounded bg-accent/70" />
        <div className="mt-2 h-3 w-40 rounded bg-foreground/80" />
        <div className="mt-4 space-y-2">
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-10 rounded bg-foreground/20" />
            <div className="relative h-1.5 w-14 rounded bg-foreground/20">
              <motion.span
                className="absolute top-1/2 left-0 h-[2px] -translate-y-1/2 rounded bg-red-400"
                initial={{ width: still ? '100%' : '0%' }}
                animate={{ width: '100%' }}
                transition={still ? { duration: 0 } : loop(0.9, 0.3)}
              />
            </div>
            <motion.div
              className="h-2.5 w-12 rounded-sm bg-accent-muted ring-1 ring-accent/30"
              initial={{ opacity: still ? 1 : 0, scale: still ? 1 : 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={still ? { duration: 0 } : loop(0.6, 0.9)}
            />
          </div>
          <div className="h-1.5 w-full rounded bg-foreground/15" />
          <div className="flex items-center gap-1.5">
            <div className="h-1.5 w-20 rounded bg-foreground/15" />
            <motion.div
              className="h-2.5 w-16 rounded-sm bg-accent-muted ring-1 ring-accent/30"
              initial={{ opacity: still ? 1 : 0, scale: still ? 1 : 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={still ? { duration: 0 } : loop(0.6, 1.3)}
            />
            <div className="h-1.5 flex-1 rounded bg-foreground/15" />
          </div>
          <div className="h-1.5 w-[85%] rounded bg-foreground/15" />
          <div className="h-1.5 w-[60%] rounded bg-foreground/15" />
        </div>
      </div>

      {/* margin comment */}
      <motion.div
        className="absolute top-8 -right-1 w-28 rounded-lg border border-accent/30 bg-elevated p-2 shadow-lg"
        initial={{ opacity: still ? 1 : 0, x: still ? 0 : 16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={still ? { duration: 0 } : loop(0.7, 1.6)}
      >
        <div className="flex items-center gap-1">
          <span className="h-3 w-3 rounded-full bg-accent" />
          <span className="h-1.5 w-10 rounded bg-foreground/40" />
        </div>
        <div className="mt-1.5 h-1 w-full rounded bg-foreground/15" />
        <div className="mt-1 h-1 w-3/4 rounded bg-foreground/15" />
      </motion.div>

      {/* APA badge */}
      <motion.span
        className="absolute bottom-3 left-0 rounded-full bg-accent px-2 py-0.5 text-[9px] font-semibold tracking-[0.12em] text-inverse-foreground uppercase shadow-md"
        initial={{ opacity: still ? 1 : 0, y: still ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={still ? { duration: 0 } : loop(0.6, 2)}
      >
        ✓ APA 7 formatted
      </motion.span>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Web — a page assembling inside a browser                            */
/* ------------------------------------------------------------------ */

function WebArt({ still }: { still: boolean }) {
  const block = (delay: number) => ({
    initial: { opacity: still ? 1 : 0, y: still ? 0 : 10, scale: still ? 1 : 0.96 },
    animate: { opacity: 1, y: 0, scale: 1 },
    transition: still ? { duration: 0 } : loop(0.55, delay),
  })

  return (
    <div className="mx-auto h-full w-full max-w-[20rem] overflow-hidden rounded-t-xl border border-inverse-foreground/15 bg-inverse-2 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.7)]">
      <div className="flex items-center gap-1.5 border-b border-inverse-foreground/10 px-3 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-red-400/80" />
        <span className="h-1.5 w-1.5 rounded-full bg-amber-400/80" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent-light/80" />
        <span className="ml-2 h-3 flex-1 rounded-full bg-inverse-foreground/10 px-2 text-[8px] leading-3 text-inverse-foreground/40">
          yourbusiness.com
        </span>
      </div>
      <div className="space-y-2 p-3">
        <motion.div className="flex items-center justify-between" {...block(0.1)}>
          <span className="h-2 w-10 rounded bg-accent-light" />
          <span className="flex gap-1.5">
            <span className="h-1.5 w-6 rounded bg-inverse-foreground/25" />
            <span className="h-1.5 w-6 rounded bg-inverse-foreground/25" />
            <span className="h-1.5 w-6 rounded bg-inverse-foreground/25" />
          </span>
        </motion.div>
        <motion.div
          className="rounded-lg bg-gradient-to-br from-accent to-accent-light p-3"
          {...block(0.35)}
        >
          <div className="h-2.5 w-28 rounded bg-inverse-foreground/90" />
          <div className="mt-1.5 h-1.5 w-20 rounded bg-inverse-foreground/50" />
          <div className="mt-2.5 h-3 w-12 rounded-full bg-inverse-foreground" />
        </motion.div>
        <div className="grid grid-cols-3 gap-1.5">
          {[0.6, 0.75, 0.9].map((d) => (
            <motion.div
              key={d}
              className="h-10 rounded-md border border-inverse-foreground/10 bg-inverse-foreground/[0.06] p-1.5"
              {...block(d)}
            >
              <div className="h-2.5 w-2.5 rounded bg-accent-light/70" />
              <div className="mt-1.5 h-1 w-full rounded bg-inverse-foreground/20" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Mobile — a phone with a live feed                                   */
/* ------------------------------------------------------------------ */

function MobileArt({ still }: { still: boolean }) {
  return (
    <div className="relative mx-auto flex h-full w-full max-w-[20rem] items-end justify-center">
      <div className="relative h-[92%] w-28 rounded-t-[1.4rem] border-[3px] border-b-0 border-inverse-foreground/25 bg-inverse-2 p-2 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.7)]">
        <div className="mx-auto h-1.5 w-8 rounded-full bg-inverse-foreground/20" />
        <div className="mt-2 h-2 w-12 rounded bg-accent-light" />
        <div className="mt-2 space-y-1.5">
          {[0.2, 0.45, 0.7].map((d, i) => (
            <motion.div
              key={d}
              className="flex items-center gap-1.5 rounded-md bg-inverse-foreground/[0.07] p-1.5"
              initial={{ opacity: still ? 1 : 0, x: still ? 0 : -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={still ? { duration: 0 } : loop(0.5, d)}
            >
              <span
                className={`h-4 w-4 shrink-0 rounded ${i === 0 ? 'bg-accent-light/80' : 'bg-inverse-foreground/20'}`}
              />
              <span className="flex-1 space-y-1">
                <span className="block h-1 w-full rounded bg-inverse-foreground/30" />
                <span className="block h-1 w-2/3 rounded bg-inverse-foreground/15" />
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* push notification */}
      <motion.div
        className="absolute top-2 right-1 flex items-center gap-2 rounded-xl border border-inverse-foreground/15 bg-inverse-foreground/10 px-2.5 py-1.5 shadow-lg backdrop-blur-md sm:right-4"
        initial={{ opacity: still ? 1 : 0, y: still ? 0 : -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={still ? { duration: 0 } : loop(0.6, 1.1)}
      >
        <span className="flex h-4 w-4 items-center justify-center rounded bg-accent text-[8px] text-inverse-foreground">
          ✓
        </span>
        <span className="text-[9px] font-medium text-inverse-foreground/85">Build passed</span>
      </motion.div>

      <motion.div
        className="absolute bottom-4 left-1 rounded-lg border border-inverse-foreground/15 bg-inverse-foreground/10 px-2 py-1 text-[9px] font-medium text-inverse-foreground/80 backdrop-blur-md sm:left-4"
        initial={{ opacity: still ? 1 : 0, y: still ? 0 : 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={still ? { duration: 0 } : loop(0.6, 1.5)}
      >
        iOS · Android
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  UI/UX — a design canvas with a moving cursor                        */
/* ------------------------------------------------------------------ */

function DesignArt({ still }: { still: boolean }) {
  return (
    <div
      className="relative mx-auto h-full w-full max-w-[20rem] overflow-hidden rounded-t-xl border border-inverse-foreground/15 bg-inverse-2"
      style={{
        backgroundImage:
          'radial-gradient(rgba(245,245,244,0.12) 1px, transparent 1px)',
        backgroundSize: '12px 12px',
      }}
    >
      {/* frames */}
      <div className="absolute top-5 left-5 h-20 w-24 rounded-lg border border-inverse-foreground/20 bg-inverse-foreground/[0.06] p-2">
        <div className="h-2 w-10 rounded bg-inverse-foreground/40" />
        <div className="mt-2 h-6 w-full rounded bg-accent/60" />
        <div className="mt-1.5 h-1.5 w-12 rounded bg-inverse-foreground/20" />
      </div>
      <motion.div
        className="absolute top-8 right-6 h-16 w-20 rounded-lg border border-inverse-foreground/20 bg-inverse-foreground/[0.06] p-2"
        animate={still ? undefined : { borderColor: ['rgba(245,245,244,0.2)', 'rgba(42,122,92,0.9)'] }}
        transition={still ? undefined : loop(0.4, 1)}
      >
        <div className="h-5 w-5 rounded-full bg-accent-light/80" />
        <div className="mt-1.5 h-1.5 w-12 rounded bg-inverse-foreground/30" />
      </motion.div>

      {/* swatches */}
      <div className="absolute bottom-3 left-5 flex gap-1.5">
        {['bg-accent', 'bg-accent-light', 'bg-accent-muted', 'bg-inverse-foreground/70'].map((c) => (
          <span key={c} className={`h-4 w-4 rounded-full ring-2 ring-inverse-2 ${c}`} />
        ))}
      </div>

      {/* cursor */}
      <motion.div
        className="absolute top-0 left-0"
        initial={{ x: still ? 210 : 60, y: still ? 52 : 70 }}
        animate={{ x: 210, y: 52 }}
        transition={still ? { duration: 0 } : loop(1.1, 0.2)}
        aria-hidden="true"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" className="drop-shadow">
          <path d="M4 3l7 18 2.5-7.5L21 11z" fill="#f5f5f4" stroke="#141414" strokeWidth="1.2" />
        </svg>
        <span className="mt-0.5 ml-3 block rounded bg-accent px-1.5 py-0.5 text-[8px] font-semibold text-inverse-foreground">
          You
        </span>
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Custom — a live dashboard                                           */
/* ------------------------------------------------------------------ */

const bars = [0.45, 0.7, 0.55, 0.85, 0.6, 0.95, 0.75]

function DashboardArt({ still }: { still: boolean }) {
  return (
    <div className="mx-auto grid h-full w-full max-w-[20rem] grid-cols-[1fr_5.5rem] gap-2 rounded-t-xl border border-inverse-foreground/15 bg-inverse-2 p-3">
      <div className="flex flex-col rounded-lg border border-inverse-foreground/10 bg-inverse-foreground/[0.04] p-2">
        <div className="h-1.5 w-12 rounded bg-inverse-foreground/30" />
        <div className="mt-auto flex h-[70%] items-end gap-1">
          {bars.map((h, i) => (
            <motion.span
              key={i}
              className={`flex-1 origin-bottom rounded-t-sm ${i === 5 ? 'bg-accent-light' : 'bg-accent/70'}`}
              style={{ height: `${h * 100}%` }}
              initial={{ scaleY: still ? 1 : 0.15 }}
              animate={{ scaleY: 1 }}
              transition={still ? { duration: 0 } : loop(0.7, 0.1 + i * 0.07)}
            />
          ))}
        </div>
      </div>
      <div className="flex flex-col gap-2">
        <div className="rounded-lg border border-inverse-foreground/10 bg-inverse-foreground/[0.04] p-2">
          <div className="h-1 w-8 rounded bg-inverse-foreground/30" />
          <p className="mt-1 text-sm leading-none font-semibold text-inverse-foreground">98%</p>
          <p className="mt-0.5 text-[8px] text-accent-light">uptime</p>
        </div>
        <div className="flex-1 rounded-lg border border-inverse-foreground/10 bg-inverse-foreground/[0.04] p-2">
          <svg viewBox="0 0 60 30" className="h-full w-full" preserveAspectRatio="none">
            <motion.path
              d="M2 26 L12 20 L22 22 L32 12 L42 15 L58 4"
              fill="none"
              stroke="var(--theme-accent-light)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: still ? 1 : 0 }}
              animate={{ pathLength: 1 }}
              transition={still ? { duration: 0 } : loop(1.2, 0.4)}
            />
          </svg>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */

const art: Record<Id, (p: { still: boolean }) => JSX.Element> = {
  research: ResearchArt,
  web: WebArt,
  mobile: MobileArt,
  uiux: DesignArt,
  custom: DashboardArt,
}

export default function ServiceIllustration({
  id,
  large = false,
}: {
  id: Id
  /** Fill the parent and scale the mockup up (used by the stacking cards). */
  large?: boolean
}) {
  const reduced = useReducedMotion()
  const Art = art[id]

  if (large) {
    return (
      <div
        className="relative flex h-full w-full items-end justify-center overflow-hidden bg-[radial-gradient(circle_at_50%_115%,rgba(42,122,92,0.55),transparent_65%)]"
        aria-hidden="true"
      >
        <div className="h-44 w-[20rem] origin-bottom scale-[1.05] sm:scale-[1.2] lg:scale-[1.45]">
          <Art still={!!reduced} />
        </div>
      </div>
    )
  }

  return (
    <div
      className="relative h-40 overflow-hidden border-b border-inverse-foreground/10 bg-[radial-gradient(circle_at_50%_120%,rgba(42,122,92,0.45),transparent_65%)] px-5 pt-5 sm:h-44"
      aria-hidden="true"
    >
      <Art still={!!reduced} />
    </div>
  )
}
