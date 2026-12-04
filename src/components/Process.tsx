import { useRef, useState, type ComponentType, type ReactNode } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import EditorialHeader from './EditorialHeader'
import { IconArrowRight, IconCheck, serviceIcons } from './Icons'

const ease = [0.22, 1, 0.36, 1] as const

/* ------------------------------------------------------------------ */
/*  Data: two tracks                                                   */
/* ------------------------------------------------------------------ */

type SceneKey = 'scan' | 'plan' | 'edit' | 'code' | 'chat' | 'ship'
type IconKey = 'search' | 'plan' | 'pen' | 'code' | 'review' | 'deliver' | 'rocket'

type Step = {
  title: string
  description: string
  outputs: string[]
  scene: SceneKey
  icon: IconKey
}

const tracks: Record<'research' | 'development', { label: string; blurb: string; steps: Step[] }> = {
  research: {
    label: 'Research & Papers',
    blurb: 'For theses, capstones, and research papers — from first draft to submission-ready.',
    steps: [
      {
        title: 'Consult',
        description: 'We review your topic, requirements, and where your paper currently stands.',
        outputs: ['Requirements check', 'Current draft review', 'Deadline set'],
        scene: 'scan',
        icon: 'search',
      },
      {
        title: 'Assess & Plan',
        description: 'We identify gaps in structure, methodology, and citations, then agree on scope.',
        outputs: ['Gap analysis', 'Revision plan', 'Agreed scope'],
        scene: 'plan',
        icon: 'plan',
      },
      {
        title: 'Edit & Refine',
        description: 'We edit chapters, strengthen the methodology, and fix formatting with you.',
        outputs: ['Chapter editing', 'Methodology support', 'APA / format fixes'],
        scene: 'edit',
        icon: 'pen',
      },
      {
        title: 'Feedback',
        description: 'You review tracked changes and we revise together until it reads right.',
        outputs: ['Tracked changes', 'Revision rounds', 'Adviser notes addressed'],
        scene: 'chat',
        icon: 'review',
      },
      {
        title: 'Finalize',
        description: 'We hand back a clean, consistently formatted paper ready to submit.',
        outputs: ['Clean final file', 'Citation check', 'Submission-ready'],
        scene: 'ship',
        icon: 'deliver',
      },
    ],
  },
  development: {
    label: 'Development',
    blurb: 'For websites, mobile apps, and custom systems — from idea to launch and beyond.',
    steps: [
      {
        title: 'Discover',
        description: 'We learn your goals, your users, and the problem the product must solve.',
        outputs: ['Kickoff call', 'Requirements', 'Feature list'],
        scene: 'scan',
        icon: 'search',
      },
      {
        title: 'Plan & Design',
        description: 'We agree on scope and timeline, then design the wireframes and UI.',
        outputs: ['Scope & timeline', 'Wireframes', 'UI design'],
        scene: 'plan',
        icon: 'plan',
      },
      {
        title: 'Build',
        description: 'We develop the product in milestones you can see and try along the way.',
        outputs: ['Milestone builds', 'Progress demos', 'Your input built in'],
        scene: 'code',
        icon: 'code',
      },
      {
        title: 'Test & Review',
        description: 'We test on real devices, fix bugs, and refine with your feedback.',
        outputs: ['QA testing', 'Bug fixes', 'Feedback rounds'],
        scene: 'chat',
        icon: 'review',
      },
      {
        title: 'Launch & Support',
        description: 'We deploy, walk you through everything, and stay available after launch.',
        outputs: ['Deployment', 'Handoff walkthrough', 'Post-launch support'],
        scene: 'ship',
        icon: 'rocket',
      },
    ],
  },
}

type TrackKey = keyof typeof tracks

/* ------------------------------------------------------------------ */
/*  Icons (self-drawing)                                               */
/* ------------------------------------------------------------------ */

const iconPaths: Record<IconKey, string[]> = {
  search: ['M11 4a7 7 0 1 1 0 14a7 7 0 0 1 0-14z', 'M20 20l-4-4', 'M8.5 11h5M11 8.5v5'],
  plan: ['M8 4h8v3H8z', 'M6 6H5a1 1 0 0 0-1 1v13a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V7a1 1 0 0 0-1-1h-1', 'M8 12h8M8 16h5'],
  pen: ['M4 20l4-1L19 8l-3-3L5 16z', 'M14 7l3 3', 'M13 20h7'],
  code: ['M8 8l-4 4 4 4', 'M16 8l4 4-4 4', 'M14 5l-4 14'],
  review: ['M4 6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-5 4v-4H6a2 2 0 0 1-2-2z', 'M9 10l2 2 4-4'],
  deliver: ['M12 3l8 4.5v9L12 21l-8-4.5v-9z', 'M4 7.5l8 4.5 8-4.5', 'M12 12v9'],
  rocket: ['M12 15l-3-3a12 12 0 0 1 9-8 12 12 0 0 1-6 11z', 'M9 12H5l2-4h4', 'M12 15v4l4-2v-4', 'M6 16c-1.5 1-2 3-2 4 1 0 3-.5 4-2'],
}

function StepIcon({ icon, active }: { icon: IconKey; active: boolean }) {
  const reduced = useReducedMotion()
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5 sm:h-6 sm:w-6"
      aria-hidden="true"
    >
      {iconPaths[icon].map((d, i) => (
        <motion.path
          key={d}
          d={d}
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ pathLength: active || reduced ? 1 : 0.0001 }}
          transition={{ duration: 0.8, ease, delay: active ? 0.1 + i * 0.15 : 0 }}
        />
      ))}
    </svg>
  )
}

/* ------------------------------------------------------------------ */
/*  Looping scenes (run while their stage is active)                   */
/* ------------------------------------------------------------------ */

function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div
      className="relative h-36 overflow-hidden rounded-2xl border border-inverse-foreground/10 bg-[radial-gradient(circle_at_50%_120%,rgba(42,122,92,0.4),transparent_70%)] bg-white/[0.02] sm:h-40 lg:h-48"
      aria-hidden="true"
    >
      <div className="flex items-center gap-1.5 border-b border-inverse-foreground/10 px-3.5 py-2">
        <span className="h-1.5 w-1.5 rounded-full bg-inverse-foreground/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-inverse-foreground/25" />
        <span className="h-1.5 w-1.5 rounded-full bg-accent-light/70" />
        <span className="ml-2 font-mono text-[10px] text-inverse-foreground/40">{label}</span>
      </div>
      <div className="relative h-[calc(100%-2rem)]">{children}</div>
    </div>
  )
}

const line = 'block h-1.5 rounded-full bg-inverse-foreground/15'
const loop = (on: boolean) => (on ? Infinity : 0)

function ScanScene({ on, label }: { on: boolean; label: string }) {
  return (
    <Frame label={label}>
      <div className="absolute inset-x-5 top-4 space-y-3">
        {[88, 70, 80, 55, 74].map((w) => (
          <span key={w} className={line} style={{ width: `${w}%` }} />
        ))}
      </div>
      <motion.div
        className="absolute top-2 left-4 h-14 w-14 rounded-full border-2 border-accent-light bg-accent-light/10 shadow-[0_0_24px_rgba(42,122,92,0.6)]"
        animate={on ? { x: [0, 160, 80, 0], y: [0, 14, 40, 0] } : { x: 0, y: 0 }}
        transition={{ duration: 4.5, repeat: loop(on), ease: 'easeInOut' }}
      >
        <span className="absolute -right-3 -bottom-3 h-1 w-5 rotate-45 rounded-full bg-accent-light" />
      </motion.div>
    </Frame>
  )
}

function PlanScene({ on, label }: { on: boolean; label: string }) {
  return (
    <Frame label={label}>
      <div className="absolute inset-x-5 top-4 space-y-3">
        {[0, 1, 2].map((i) => (
          <div key={i} className="flex items-center gap-2.5">
            <motion.span
              className="flex h-4 w-4 items-center justify-center rounded border border-accent-light/60"
              animate={on ? { backgroundColor: ['rgba(42,122,92,0)', 'rgba(42,122,92,1)', 'rgba(42,122,92,1)', 'rgba(42,122,92,0)'] } : {}}
              transition={{ duration: 3.6, times: [0, 0.15, 0.85, 1], delay: i * 0.5, repeat: loop(on), repeatDelay: 0.4 }}
            >
              <IconCheck className="h-2.5 w-2.5 text-inverse-foreground" />
            </motion.span>
            <span className={line} style={{ width: `${70 - i * 12}%` }} />
          </div>
        ))}
        <div className="flex gap-1.5 pt-1">
          {['Wk 1', 'Wk 2', 'Wk 3', 'Wk 4'].map((w, i) => (
            <motion.span
              key={w}
              className="rounded-md bg-accent/40 px-2 py-0.5 font-mono text-[9px] text-inverse-foreground/80"
              initial={{ opacity: 0.3 }}
              animate={on ? { opacity: [0.3, 1, 0.3] } : { opacity: 0.3 }}
              transition={{ duration: 2.4, delay: i * 0.4, repeat: loop(on) }}
            >
              {w}
            </motion.span>
          ))}
        </div>
      </div>
    </Frame>
  )
}

function EditScene({ on, label }: { on: boolean; label: string }) {
  const rows = [
    { w: 82, strike: [12, 38] },
    { w: 90, strike: null },
    { w: 68, strike: [30, 30] },
    { w: 76, strike: null },
  ]
  return (
    <Frame label={label}>
      <div className="absolute inset-x-5 top-4 space-y-3.5">
        {rows.map((r, i) => (
          <div key={i} className="relative">
            <span className={line} style={{ width: `${r.w}%` }} />
            {r.strike && (
              <>
                <motion.span
                  className="absolute top-1/2 h-[2px] -translate-y-1/2 rounded bg-red-400/80"
                  style={{ left: `${r.strike[0]}%` }}
                  animate={on ? { width: ['0%', `${r.strike[1]}%`, `${r.strike[1]}%`, `${r.strike[1]}%`], opacity: [1, 1, 0, 0] } : { width: '0%' }}
                  transition={{ duration: 3.8, times: [0, 0.25, 0.55, 1], delay: i * 0.3, repeat: loop(on) }}
                />
                <motion.span
                  className="absolute top-1/2 h-1.5 -translate-y-1/2 rounded-full bg-accent-light"
                  style={{ left: `${r.strike[0]}%` }}
                  animate={on ? { width: ['0%', '0%', `${r.strike[1]}%`, `${r.strike[1]}%`], opacity: [0, 0, 1, 0] } : { width: '0%' }}
                  transition={{ duration: 3.8, times: [0, 0.4, 0.6, 1], delay: i * 0.3, repeat: loop(on) }}
                />
              </>
            )}
          </div>
        ))}
      </div>
      <motion.span
        className="absolute right-4 bottom-3 rounded-full bg-accent/50 px-2 py-0.5 font-mono text-[9px] text-inverse-foreground/90"
        animate={on ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 3.8, times: [0, 0.55, 0.62, 0.9, 1], repeat: loop(on) }}
      >
        APA 7 ✓
      </motion.span>
    </Frame>
  )
}

function CodeScene({ on, label }: { on: boolean; label: string }) {
  const rows = [
    { indent: 0, parts: [18, 30], color: 'bg-accent-light/80' },
    { indent: 1, parts: [22, 34], color: 'bg-inverse-foreground/30' },
    { indent: 2, parts: [14, 40], color: 'bg-amber-300/60' },
    { indent: 1, parts: [26, 18], color: 'bg-inverse-foreground/30' },
    { indent: 0, parts: [10], color: 'bg-accent-light/80' },
  ]
  return (
    <Frame label={label}>
      <div className="absolute inset-x-4 top-3 space-y-2.5">
        {rows.map((r, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-3 font-mono text-[9px] text-inverse-foreground/25">{i + 1}</span>
            <motion.div
              className="flex origin-left gap-1.5"
              style={{ paddingLeft: r.indent * 14 }}
              animate={on ? { clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)', 'inset(0 0% 0 0)', 'inset(0 100% 0 0)'] } : { clipPath: 'inset(0 100% 0 0)' }}
              transition={{ duration: 4, times: [0, 0.2, 0.85, 1], delay: i * 0.3, repeat: loop(on), ease: 'linear' }}
            >
              {r.parts.map((w, j) => (
                <span key={j} className={`h-1.5 rounded-full ${j === 0 ? r.color : 'bg-inverse-foreground/15'}`} style={{ width: w * 2 }} />
              ))}
            </motion.div>
          </div>
        ))}
      </div>
      <motion.span
        className="absolute right-4 bottom-3 rounded-full bg-accent/50 px-2 py-0.5 font-mono text-[9px] text-inverse-foreground/90"
        animate={on ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 0 }}
        transition={{ duration: 4, times: [0, 0.5, 0.58, 0.85, 1], repeat: loop(on) }}
      >
        build passing ✓
      </motion.span>
    </Frame>
  )
}

function ChatScene({ on, label, research }: { on: boolean; label: string; research: boolean }) {
  const bubbles = research
    ? [
        { me: false, text: 'Can we tighten chapter 2?' },
        { me: true, text: 'Revised — see tracked changes ✓' },
        { me: false, text: 'My adviser approved it!' },
      ]
    : [
        { me: false, text: 'The menu feels slow on mobile' },
        { me: true, text: 'Fixed & redeployed ✓' },
        { me: false, text: 'Perfect, thank you!' },
      ]
  return (
    <Frame label={label}>
      <div className="absolute inset-x-4 top-3 space-y-2">
        {bubbles.map((b, i) => (
          <motion.div
            key={i}
            className={`flex ${b.me ? 'justify-end' : ''}`}
            initial={{ opacity: 0 }}
            animate={on ? { opacity: [0, 1, 1, 0], y: [8, 0, 0, 0], scale: [0.9, 1, 1, 1] } : { opacity: 0 }}
            transition={{ duration: 4.4, times: [0, 0.1, 0.85, 1], delay: i * 0.75, repeat: loop(on), repeatDelay: 0.2 }}
          >
            <span
              className={`rounded-xl px-2.5 py-1 text-[10.5px] leading-tight ${
                b.me
                  ? 'rounded-br-sm bg-accent-light text-inverse-foreground'
                  : 'rounded-bl-sm bg-inverse-foreground/12 text-inverse-foreground/85'
              }`}
            >
              {b.text}
            </span>
          </motion.div>
        ))}
      </div>
    </Frame>
  )
}

function ShipScene({ on, label, file, done }: { on: boolean; label: string; file: string; done: string }) {
  return (
    <Frame label={label}>
      <div className="absolute inset-x-5 top-1/2 -translate-y-1/2">
        <div className="flex items-center justify-between font-mono text-[10px] text-inverse-foreground/60">
          <span>{file}</span>
          <motion.span
            className="text-accent-light"
            animate={on ? { opacity: [0, 0, 1, 1, 0] } : { opacity: 0 }}
            transition={{ duration: 3.6, times: [0, 0.55, 0.6, 0.92, 1], repeat: loop(on) }}
          >
            {done}
          </motion.span>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-inverse-foreground/10">
          <motion.span
            className="block h-full rounded-full bg-gradient-to-r from-accent to-accent-light"
            initial={{ width: '0%' }}
            animate={on ? { width: ['0%', '100%', '100%', '0%'] } : { width: '0%' }}
            transition={{ duration: 3.6, times: [0, 0.55, 0.92, 1], repeat: loop(on), ease: 'easeInOut' }}
          />
        </div>
      </div>
    </Frame>
  )
}

function StageScene({ step, track, on }: { step: Step; track: TrackKey; on: boolean }) {
  const research = track === 'research'
  switch (step.scene) {
    case 'scan':
      return <ScanScene on={on} label={research ? 'thesis_draft.docx' : 'requirements.md'} />
    case 'plan':
      return <PlanScene on={on} label={research ? 'revision_plan' : 'project_scope'} />
    case 'edit':
      return <EditScene on={on} label="chapter_3.docx — editing" />
    case 'code':
      return <CodeScene on={on} label="app/page.tsx" />
    case 'chat':
      return <ChatScene on={on} research={research} label="feedback" />
    case 'ship':
      return research ? (
        <ShipScene on={on} label="final" file="thesis_final.docx" done="Ready to submit ✓" />
      ) : (
        <ShipScene on={on} label="deploy" file="yourapp.com" done="Live ✓" />
      )
  }
}

/* ------------------------------------------------------------------ */
/*  One stage on the journey                                           */
/* ------------------------------------------------------------------ */

function Stage({ step, index, track }: { step: Step; index: number; track: TrackKey }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLLIElement>(null)
  // active once the stage reaches the middle of the screen (reverses on scroll up)
  const inView = useInView(ref, { margin: '0px 0px -45% 0px' })
  const active = inView || Boolean(reduced)
  const left = index % 2 === 0
  const n = String(index + 1).padStart(2, '0')

  const card = (
    <motion.div
      className={`relative w-full rounded-2xl border p-5 backdrop-blur transition-[border-color,background-color,box-shadow] duration-700 sm:p-6 lg:max-w-xl ${
        active
          ? 'border-accent-light/35 bg-white/[0.07] shadow-[0_30px_70px_-40px_rgba(42,122,92,0.7)]'
          : 'border-inverse-foreground/10 bg-white/[0.03]'
      }`}
      initial={reduced ? false : { opacity: 0, x: left ? -50 : 50, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.85, ease }}
    >
      <div className="flex items-center justify-between">
        <p className="font-mono text-xs text-accent-light">Step {n}</p>
        <motion.span
          className="rounded-full border border-accent-light/30 px-2 py-0.5 text-[10px] font-semibold tracking-[0.12em] text-accent-light uppercase"
          animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.9 }}
          transition={{ duration: 0.4 }}
        >
          In focus
        </motion.span>
      </div>
      <h3 className="mt-1.5 text-2xl font-semibold tracking-[-0.02em] text-inverse-foreground sm:text-[1.75rem]">
        {step.title}
      </h3>
      <p className="mt-2 text-[15px] leading-relaxed text-inverse-foreground/70">{step.description}</p>

      {/* scene inside the card on mobile/tablet */}
      <div className="mt-5 lg:hidden">
        <StageScene step={step} track={track} on={active && !reduced} />
      </div>

      <ul className="mt-5 flex flex-wrap gap-1.5">
        {step.outputs.map((item, i) => (
          <motion.li
            key={item}
            className="inline-flex items-center gap-1.5 rounded-full border border-inverse-foreground/15 bg-inverse-foreground/[0.04] px-2.5 py-1 text-xs text-inverse-foreground/85"
            initial={reduced ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, ease, delay: 0.3 + i * 0.08 }}
          >
            <IconCheck className="h-3 w-3 text-accent-light" />
            {item}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  )

  const scene = (
    <motion.div
      className="w-full max-w-md"
      initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 0.9, ease, delay: 0.1 }}
    >
      <div className={`transition-opacity duration-700 ${active ? 'opacity-100' : 'opacity-45'}`}>
        <StageScene step={step} track={track} on={active && !reduced} />
      </div>
    </motion.div>
  )

  return (
    <li
      ref={ref}
      className="relative grid grid-cols-[3rem_1fr] gap-4 sm:gap-6 lg:grid-cols-[1fr_5rem_1fr] lg:gap-10"
    >
      <div className="hidden lg:flex lg:items-center lg:justify-end">{left ? card : scene}</div>

      {/* node on the line */}
      <div className="relative flex justify-center pt-6 lg:items-center lg:pt-0">
        <div className="relative z-10">
          <motion.span
            className="absolute inset-0 rounded-2xl bg-accent-light"
            animate={active && !reduced ? { scale: [1, 1.9], opacity: [0.5, 0] } : { opacity: 0 }}
            transition={{ duration: 1.8, repeat: active ? Infinity : 0, ease: 'easeOut' }}
            aria-hidden="true"
          />
          <motion.span
            className="relative flex h-12 w-12 items-center justify-center rounded-2xl border sm:h-14 sm:w-14"
            animate={{
              backgroundColor: active ? 'rgba(30,92,69,1)' : 'rgba(20,20,20,1)',
              borderColor: active ? 'rgba(42,122,92,0.9)' : 'rgba(245,245,244,0.15)',
              color: active ? 'rgba(245,245,244,1)' : 'rgba(245,245,244,0.4)',
              scale: active ? 1 : 0.88,
              boxShadow: active ? '0 0 40px -6px rgba(42,122,92,0.9)' : '0 0 0 0 rgba(0,0,0,0)',
            }}
            transition={{ duration: 0.5, ease }}
          >
            <StepIcon icon={step.icon} active={active} />
          </motion.span>
        </div>
      </div>

      <div className="min-w-0 lg:flex lg:items-center">
        <div className="w-full lg:hidden">{card}</div>
        <div className="hidden w-full lg:block">{left ? scene : card}</div>
      </div>
    </li>
  )
}

/* ------------------------------------------------------------------ */
/*  Journey for one track                                              */
/* ------------------------------------------------------------------ */

function Journey({ track }: { track: TrackKey }) {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLOListElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 60%', 'end 55%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 })
  const dotTop = useTransform(fill, (v) => `${v * 100}%`)

  return (
    <div className="relative">
      <div
        className="absolute top-0 bottom-0 left-[1.5rem] w-px -translate-x-1/2 bg-inverse-foreground/10 lg:left-1/2"
        aria-hidden="true"
      >
        <motion.div
          className="absolute inset-x-0 top-0 h-full origin-top bg-gradient-to-b from-accent-light via-accent-light to-accent shadow-[0_0_12px_rgba(42,122,92,0.8)]"
          style={{ scaleY: reduced ? 1 : fill }}
        />
        {!reduced && (
          <motion.span
            className="absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-inverse-foreground shadow-[0_0_16px_4px_rgba(42,122,92,0.9)]"
            style={{ top: dotTop }}
          />
        )}
      </div>

      <ol ref={ref} className="relative space-y-10 sm:space-y-14 lg:space-y-8">
        {tracks[track].steps.map((step, i) => (
          <Stage key={step.title} step={step} index={i} track={track} />
        ))}
      </ol>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

const trackIcons: Record<TrackKey, ComponentType<{ className?: string }>> = {
  research: serviceIcons.research,
  development: serviceIcons.web,
}

export default function Process() {
  const reduced = useReducedMotion()
  const [track, setTrack] = useState<TrackKey>('research')
  const sectionRef = useRef<HTMLElement>(null)

  const choose = (t: TrackKey) => {
    if (t === track) return
    setTrack(t)
    // keep the toggle in view when switching from far down the journey
    const el = document.getElementById('process-toggle')
    if (el && el.getBoundingClientRect().top < 0) {
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' })
    }
  }

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative w-full overflow-clip bg-inverse text-inverse-foreground [color-scheme:dark]"
      aria-labelledby="process-heading"
    >
      {/* backdrop */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div
          className="absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_80%_40%_at_50%_0%,black,transparent)]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div className="absolute -top-40 left-1/2 h-[28rem] w-[44rem] -translate-x-1/2 rounded-full bg-accent/25 blur-[120px]" />
        <div className="absolute bottom-0 left-1/2 h-[20rem] w-[40rem] -translate-x-1/2 translate-y-1/2 rounded-full bg-accent/20 blur-[120px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-light/60 to-transparent" />
      </div>

      <div className="container-narrow relative section-padding">
        <EditorialHeader
          index="04"
          label="Process"
          id="process-heading"
          title="How we work,"
          highlight="step by step."
          description="Two clear processes — one for research papers, one for development. Pick yours to see exactly what happens next."
          inverse
        />

        {/* track toggle */}
        <div id="process-toggle" className="mt-10 flex flex-col items-center gap-4 sm:mt-14">
          <div
            role="tablist"
            aria-label="Choose a process"
            className="relative inline-flex w-full max-w-md rounded-2xl border border-inverse-foreground/12 bg-white/[0.04] p-1.5 backdrop-blur sm:w-auto"
          >
            {(Object.keys(tracks) as TrackKey[]).map((t) => {
              const Icon = trackIcons[t]
              const selected = t === track
              return (
                <button
                  key={t}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="process-journey"
                  onClick={() => choose(t)}
                  className={`relative flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-accent-light/60 focus-visible:outline-none sm:px-6 ${
                    selected ? 'text-inverse-foreground' : 'text-inverse-foreground/55 hover:text-inverse-foreground'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="process-track-pill"
                      className="absolute inset-0 rounded-xl bg-accent shadow-[0_10px_30px_-10px_rgba(42,122,92,0.9)]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  <Icon className="relative h-4 w-4" />
                  <span className="relative whitespace-nowrap">{tracks[t].label}</span>
                </button>
              )
            })}
          </div>
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={track}
              className="max-w-md text-center text-sm text-inverse-foreground/60"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3, ease }}
            >
              {tracks[track].blurb}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* the journey */}
        <div id="process-journey" role="tabpanel" className="mt-12 sm:mt-16">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={track}
              initial={reduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.45, ease }}
            >
              <Journey track={track} />
            </motion.div>
          </AnimatePresence>
        </div>

        <motion.a
          href="#contact"
          className="group relative mt-14 flex flex-col items-start justify-between gap-4 overflow-hidden rounded-2xl border border-accent-light/25 bg-gradient-to-r from-accent/40 via-accent/15 to-transparent p-6 transition-colors hover:border-accent-light/50 sm:flex-row sm:items-center sm:p-8 lg:mt-20"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
        >
          <span
            className="pointer-events-none absolute inset-y-0 -left-1/3 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-1000 group-hover:translate-x-[400%]"
            aria-hidden="true"
          />
          <span className="relative">
            <span className="block text-xl font-semibold tracking-tight text-inverse-foreground sm:text-2xl">
              Ready for step one?
            </span>
            <span className="mt-1 block text-sm text-inverse-foreground/65">
              Clear scope before work starts · regular check-ins · files ready at handoff.
            </span>
          </span>
          <span className="relative inline-flex shrink-0 items-center gap-2 rounded-full bg-inverse-foreground px-5 py-3 text-sm font-semibold text-inverse transition-transform group-hover:scale-[1.03]">
            Start the conversation
            <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </motion.a>
      </div>
    </section>
  )
}
