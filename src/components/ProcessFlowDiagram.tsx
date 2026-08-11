import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type RefObject,
} from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { processSteps } from '../data/content'
import {
  IconCheck,
  IconCode,
  IconLayers,
  IconMessage,
  IconSearch,
} from './Icons'
import {
  buildProcessFlowPaths,
  clampProcessStepIndex,
  getActiveSteps,
  getCurrentStepIndex,
  getFlowPhase,
  getPointOnPath,
  getStepStatesForIndex,
  PROCESS_STEP_COUNT,
  type Box,
  type FlowPhase,
  type Point,
  type ProcessFlowPaths,
  type StepState,
} from '../lib/processFlowPaths'

const TRAIL_OFFSETS = [0, 0.014, 0.028, 0.042]

const stepIcons: ComponentType<{ className?: string }>[] = [
  IconSearch,
  IconLayers,
  IconCode,
  IconMessage,
  IconCheck,
]

const stepStatusLabel: Record<StepState, string> = {
  completed: 'Done',
  active: 'In progress',
  upcoming: 'Up next',
}

function useInView(
  ref: RefObject<HTMLElement | null>,
  threshold = 0.15,
): boolean {
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold },
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, threshold])

  return inView
}

function useDocumentVisible(): boolean {
  const [visible, setVisible] = useState(
    () => typeof document === 'undefined' || !document.hidden,
  )

  useEffect(() => {
    const onVisibilityChange = () => setVisible(!document.hidden)
    document.addEventListener('visibilitychange', onVisibilityChange)
    return () =>
      document.removeEventListener('visibilitychange', onVisibilityChange)
  }, [])

  return visible
}

function useProcessFlowPhase(enabled: boolean): FlowPhase {
  const [phase, setPhase] = useState<FlowPhase>({ kind: 'idle' })
  const startRef = useRef<number | null>(null)
  const elapsedRef = useRef(0)

  useEffect(() => {
    if (!enabled) {
      startRef.current = null
      return
    }

    let frame = 0

    if (startRef.current === null) {
      startRef.current = performance.now() - elapsedRef.current * 1000
    }

    const tick = (now: number) => {
      const elapsed = (now - (startRef.current ?? now)) / 1000
      elapsedRef.current = elapsed
      setPhase(getFlowPhase(elapsed))
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [enabled])

  return phase
}

function useAnimatedStepIndex(phase: FlowPhase): number {
  const lastFlowIndexRef = useRef(0)

  if (phase.kind === 'flow') {
    const index = getCurrentStepIndex(phase, PROCESS_STEP_COUNT)
    lastFlowIndexRef.current = index
    return index
  }

  return lastFlowIndexRef.current
}

function useElementBoxes(
  containerRef: RefObject<HTMLDivElement | null>,
  cardRefs: RefObject<(HTMLDivElement | null)[]>,
) {
  const [boxes, setBoxes] = useState<Box[]>([])

  useLayoutEffect(() => {
    const container = containerRef.current
    if (!container) return

    const measure = () => {
      const containerRect = container.getBoundingClientRect()
      const nextBoxes =
        cardRefs.current?.map((card) => {
          if (!card) return { x: 0, y: 0, width: 0, height: 0 }
          const rect = card.getBoundingClientRect()
          return {
            x: rect.left - containerRect.left,
            y: rect.top - containerRect.top,
            width: rect.width,
            height: rect.height,
          }
        }) ?? []

      if (nextBoxes.every((box) => box.width > 0)) {
        setBoxes(nextBoxes)
      }
    }

    measure()

    const observer = new ResizeObserver(measure)
    observer.observe(container)
    cardRefs.current?.forEach((card) => {
      if (card) observer.observe(card)
    })

    window.addEventListener('resize', measure)

    return () => {
      observer.disconnect()
      window.removeEventListener('resize', measure)
    }
  }, [containerRef, cardRefs])

  return boxes
}

function FlowParticle({
  position,
  opacity = 1,
  size = 1,
}: {
  position: Point
  opacity?: number
  size?: number
}) {
  return (
    <g style={{ opacity }}>
      <circle cx={position.x} cy={position.y} r={16 * size} fill="url(#flow-glow)" />
      <circle
        cx={position.x}
        cy={position.y}
        r={5.5 * size}
        fill="url(#flow-core)"
        filter="url(#flow-particle-blur)"
      />
      <circle cx={position.x} cy={position.y} r={2.2 * size} fill="#ffffff" />
    </g>
  )
}

function ParticleTrail({
  pathRef,
  progress,
  reducedMotion,
}: {
  pathRef: RefObject<SVGPathElement | null>
  progress: number
  reducedMotion: boolean
}) {
  if (reducedMotion) return null

  const trail = TRAIL_OFFSETS.map((offset, index) => {
    const t = progress - offset
    if (t < 0) return null
    return {
      point: getPointOnPath(pathRef.current, t),
      opacity: 1 - index * 0.22,
      size: 1 - index * 0.12,
      key: index,
    }
  }).filter(Boolean) as {
    point: Point
    opacity: number
    size: number
    key: number
  }[]

  return (
    <>
      {trail
        .slice()
        .reverse()
        .map(({ point, opacity, size, key }) => (
          <FlowParticle key={key} position={point} opacity={opacity} size={size} />
        ))}
    </>
  )
}

function FlowLinkLines({ paths }: { paths: ProcessFlowPaths }) {
  const links = paths.tracks.filter((track) => track.id.startsWith('link-'))

  return (
    <>
      {links.map((link) => (
        <path
          key={link.id}
          d={link.d}
          fill="none"
          stroke="rgba(110, 231, 183, 0.5)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      ))}
    </>
  )
}

function FlowParticleLayer({
  paths,
  phase,
  reducedMotion,
}: {
  paths: ProcessFlowPaths
  phase: FlowPhase
  reducedMotion: boolean
}) {
  const pathRef = useRef<SVGPathElement>(null)

  return (
    <>
      <path ref={pathRef} d={paths.fullPath} fill="none" stroke="none" />

      {phase.kind === 'flow' && (
        <ParticleTrail
          pathRef={pathRef}
          progress={phase.progress}
          reducedMotion={reducedMotion}
        />
      )}
    </>
  )
}

function ProcessProgressRail({
  stepStates,
  focusedIndex,
  pinnedIndex,
  onFocusStep,
}: {
  stepStates: StepState[]
  focusedIndex: number
  pinnedIndex: number | null
  onFocusStep: (index: number | null) => void
}) {
  return (
    <div className="mb-8 hidden lg:block">
      <div className="relative flex items-start gap-2">
        <motion.div
          className="absolute top-[15px] right-4 left-4 h-px overflow-hidden bg-white/18"
          aria-hidden="true"
        >
          <motion.div
            className="h-full origin-left bg-gradient-to-r from-accent-light/80 to-accent-light"
            initial={false}
            animate={{
              scaleX:
                processSteps.length > 1
                  ? focusedIndex / (processSteps.length - 1)
                  : 0,
            }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        {processSteps.map((step, index) => {
          const state = stepStates[index]
          const isFocused = index === focusedIndex

          return (
            <button
              key={step.step}
              type="button"
              onClick={() =>
                onFocusStep(pinnedIndex === index ? null : index)
              }
              className="group relative z-10 flex flex-1 flex-col items-center gap-2.5 text-center"
              aria-current={isFocused ? 'step' : undefined}
            >
              <span
                className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs font-semibold transition-all ${
                  state === 'completed'
                    ? 'border-accent-light/50 bg-accent/30 text-accent-light'
                    : isFocused
                      ? 'border-accent-light bg-accent-light text-[#08110d] shadow-[0_0_24px_rgba(110,231,183,0.55)]'
                      : 'border-white/25 bg-[#101816] text-white/60 group-hover:border-white/40 group-hover:text-white/85'
                }`}
              >
                {state === 'completed' ? (
                  <IconCheck className="h-3.5 w-3.5" />
                ) : (
                  index + 1
                )}
              </span>
              <span
                className={`text-xs font-medium transition-colors ${
                  isFocused ? 'text-accent-light' : 'text-inverse-foreground/55 group-hover:text-inverse-foreground/80'
                }`}
              >
                {step.title}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ProcessFlowCard({
  step,
  index,
  state,
  isHighlighted,
  cardRef,
  onHover,
  onLeave,
}: {
  step: (typeof processSteps)[number]
  index: number
  state: StepState
  isHighlighted: boolean
  cardRef: (node: HTMLDivElement | null) => void
  onHover: () => void
  onLeave: () => void
}) {
  const Icon = stepIcons[index]
  const glowing = isHighlighted

  return (
    <motion.article
      ref={cardRef}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      onFocus={onHover}
      onBlur={onLeave}
      tabIndex={0}
      role="group"
      aria-label={`Step ${index + 1}: ${step.title}. ${stepStatusLabel[state]}.`}
      className="relative flex h-full min-h-[168px] flex-col overflow-hidden rounded-2xl border border-white/22 bg-[#101816] p-4 outline-none transition-shadow focus-visible:ring-2 focus-visible:ring-accent-light/70 xl:min-h-[184px] xl:p-5"
      animate={{
        borderColor: glowing
          ? 'rgba(110, 231, 183, 0.65)'
          : state === 'completed'
            ? 'rgba(110, 231, 183, 0.32)'
            : 'rgba(255, 255, 255, 0.22)',
        backgroundColor: glowing ? '#141f1b' : '#101816',
        boxShadow: glowing
          ? '0 0 28px rgba(110, 231, 183, 0.18), 0 8px 24px rgba(0,0,0,0.35)'
          : '0 4px 16px rgba(0,0,0,0.22)',
        y: glowing ? -2 : 0,
      }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent transition-opacity ${
          glowing ? 'via-accent-light/80 opacity-100' : 'via-white/10 opacity-60'
        }`}
        aria-hidden="true"
      />

      {glowing && (
        <motion.div
          className="pointer-events-none absolute top-4 right-0 bottom-4 z-10 w-[2px] bg-gradient-to-b from-transparent via-accent-light to-transparent"
          initial={{ opacity: 0, scaleY: 0.5 }}
          animate={{ opacity: 1, scaleY: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          aria-hidden="true"
        />
      )}

      <div className="relative z-10 flex items-start justify-between gap-3">
        <span
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all ${
            glowing
              ? 'border-accent-light/35 bg-accent-light/15 text-accent-light'
              : state === 'completed'
                ? 'border-accent-light/25 bg-accent/20 text-accent-light/90'
                : 'border-white/18 bg-white/[0.06] text-white/55'
          }`}
        >
          {state === 'completed' && !glowing ? (
            <IconCheck className="h-4 w-4" />
          ) : (
            <Icon className="h-4 w-4" />
          )}
        </span>

        <span
          className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase ${
            glowing
              ? 'border-accent-light/30 bg-accent-light/10 text-accent-light'
              : state === 'completed'
                ? 'border-accent-light/20 bg-accent/10 text-accent-light/80'
                : 'border-white/10 bg-white/[0.04] text-white/40'
          }`}
        >
          {glowing ? 'Now' : stepStatusLabel[state]}
        </span>
      </div>

      <span
        className={`relative z-10 mt-4 text-2xl font-semibold tabular-nums xl:text-[1.75rem] ${
          glowing ? 'text-accent-light' : state === 'completed' ? 'text-white/35' : 'text-white/20'
        }`}
      >
        {step.step}
      </span>

      <h3 className="relative z-10 mt-1.5 text-sm font-semibold text-inverse-foreground xl:text-base">
        {step.title}
      </h3>
      <p className="relative z-10 mt-2 flex-1 text-xs leading-relaxed text-inverse-foreground/78 xl:text-sm">
        {step.description}
      </p>
    </motion.article>
  )
}

function ProcessLiveStatus({
  stepIndex,
  reducedMotion,
}: {
  stepIndex: number
  reducedMotion: boolean
}) {
  const safeIndex = clampProcessStepIndex(stepIndex)
  const step = processSteps[safeIndex]

  if (!step) return null

  return (
    <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <p className="type-eyebrow text-accent-light/80">Current step</p>
        <p className="mt-1 text-sm font-medium text-inverse-foreground sm:text-base">
          <span className="text-accent-light">{step.step}</span>
          <span className="mx-2 text-white/25" aria-hidden="true">
            /
          </span>
          {step.title}
        </p>
      </div>

      <p className="text-xs text-inverse-foreground/70 sm:max-w-xs sm:text-right sm:text-sm">
        {reducedMotion
          ? 'Follow each step from discovery through delivery.'
          : 'Watch the flow move through each stage of our workflow.'}
      </p>
    </div>
  )
}

function DesktopProcessFlow() {
  const containerRef = useRef<HTMLDivElement>(null)
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])
  const reducedMotion = useReducedMotion()
  const inView = useInView(containerRef)
  const documentVisible = useDocumentVisible()
  const animate = !reducedMotion && inView && documentVisible
  const phase = useProcessFlowPhase(animate)
  const boxes = useElementBoxes(containerRef, cardRefs)
  const paths = useMemo(
    () => (boxes.length === 5 ? buildProcessFlowPaths(boxes) : null),
    [boxes],
  )

  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null)

  const activeSteps = useMemo(() => getActiveSteps(phase), [phase])
  const animatedIndex = useAnimatedStepIndex(phase)
  const stepStates = useMemo(
    () => getStepStatesForIndex(animatedIndex, PROCESS_STEP_COUNT),
    [animatedIndex],
  )
  const focusedIndex = clampProcessStepIndex(
    pinnedIndex ?? hoveredIndex ?? animatedIndex,
  )
  const focusedStep = processSteps[focusedIndex]

  const setCardRef = (index: number) => (node: HTMLDivElement | null) => {
    cardRefs.current[index] = node
  }

  return (
    <div className="hidden lg:block">
      <ProcessLiveStatus
        stepIndex={focusedIndex}
        reducedMotion={Boolean(reducedMotion)}
      />

      <ProcessProgressRail
        stepStates={stepStates}
        focusedIndex={focusedIndex}
        pinnedIndex={pinnedIndex}
        onFocusStep={setPinnedIndex}
      />

      <div
        ref={containerRef}
        className="relative min-h-[260px] w-full"
        aria-label="Animated process workflow diagram"
      >
        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {focusedStep && (
            <>
              Step {focusedIndex + 1}: {focusedStep.title}.{' '}
              {stepStatusLabel[stepStates[focusedIndex] ?? 'upcoming']}.
            </>
          )}
        </div>

        {paths && (
          <svg
            className="pointer-events-none absolute inset-0 z-0 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <FlowLinkLines paths={paths} />
          </svg>
        )}

        <div className="relative z-10 grid w-full grid-cols-5 gap-3 xl:gap-5 2xl:gap-6">
          {processSteps.map((step, index) => {
            const isAnimatedActive = activeSteps.has(index)
            const isHighlighted =
              hoveredIndex === index ||
              pinnedIndex === index ||
              (pinnedIndex === null && hoveredIndex === null && isAnimatedActive)

            return (
              <ProcessFlowCard
                key={step.step}
                step={step}
                index={index}
                state={stepStates[index]}
                isHighlighted={isHighlighted}
                cardRef={setCardRef(index)}
                onHover={() => setHoveredIndex(index)}
                onLeave={() => setHoveredIndex(null)}
              />
            )
          })}
        </div>

        {paths && (
          <svg
            className="pointer-events-none absolute inset-0 z-20 h-full w-full overflow-visible"
            aria-hidden="true"
          >
            <defs>
              <radialGradient id="flow-glow">
                <stop offset="0%" stopColor="rgba(110, 231, 183, 0.95)" />
                <stop offset="50%" stopColor="rgba(42, 122, 92, 0.4)" />
                <stop offset="100%" stopColor="rgba(30, 92, 69, 0)" />
              </radialGradient>
              <radialGradient id="flow-core">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="45%" stopColor="#6ee7b7" />
                <stop offset="100%" stopColor="#2a7a5c" />
              </radialGradient>
              <filter id="flow-particle-blur" x="-100%" y="-100%" width="300%" height="300%">
                <feGaussianBlur stdDeviation="1.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <FlowParticleLayer
              paths={paths}
              phase={phase}
              reducedMotion={Boolean(reducedMotion)}
            />
          </svg>
        )}
      </div>

      {pinnedIndex !== null && (
        <p className="mt-4 text-center text-xs text-inverse-foreground/50">
          Viewing step {pinnedIndex + 1}. Click another step to compare, or wait
          for the animation to continue.
        </p>
      )}
    </div>
  )
}

function MobileProcessFlow() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const inView = useInView(containerRef)
  const documentVisible = useDocumentVisible()
  const animate = !reducedMotion && inView && documentVisible
  const phase = useProcessFlowPhase(animate)
  const [pinnedIndex, setPinnedIndex] = useState<number | null>(null)
  const animatedIndex = useAnimatedStepIndex(phase)
  const focusedIndex = clampProcessStepIndex(pinnedIndex ?? animatedIndex)
  const stepStates = useMemo(
    () => getStepStatesForIndex(focusedIndex, PROCESS_STEP_COUNT),
    [focusedIndex],
  )
  const flowProgress =
    phase.kind === 'flow' && pinnedIndex === null ? phase.progress : null

  return (
    <div ref={containerRef} className="lg:hidden">
      <ProcessLiveStatus
        stepIndex={focusedIndex}
        reducedMotion={Boolean(reducedMotion)}
      />

      <div className="relative space-y-3" role="list">
        {processSteps.map((step, index) => {
          const state = stepStates[index]
          const isOpen = focusedIndex === index
          const Icon = stepIcons[index]
          const connectorFilled = index < focusedIndex

          return (
            <div key={step.step} role="listitem">
              <button
                type="button"
                onClick={() =>
                  setPinnedIndex(pinnedIndex === index ? null : index)
                }
                aria-expanded={isOpen}
                className={`w-full rounded-2xl border p-4 text-left transition-all ${
                  isOpen
                    ? 'border-accent-light/40 bg-[#111916] shadow-[0_0_24px_rgba(110,231,183,0.12)]'
                    : state === 'completed'
                      ? 'border-accent-light/20 bg-white/[0.05]'
                      : 'border-white/15 bg-white/[0.04]'
                }`}
              >
                <div className="flex items-start gap-3">
                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                      isOpen
                        ? 'border-accent-light/35 bg-accent-light/15 text-accent-light'
                        : state === 'completed'
                          ? 'border-accent-light/25 bg-accent/20 text-accent-light'
                          : 'border-white/12 bg-white/[0.04] text-white/45'
                    }`}
                  >
                    {state === 'completed' && !isOpen ? (
                      <IconCheck className="h-4 w-4" />
                    ) : (
                      <Icon className="h-4 w-4" />
                    )}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold tracking-wide text-accent-light/80 uppercase">
                        Step {step.step}
                      </p>
                      <span
                        className={`rounded-full border px-2 py-0.5 text-[10px] font-medium uppercase ${
                          isOpen
                            ? 'border-accent-light/30 bg-accent-light/10 text-accent-light'
                            : 'border-white/10 text-white/45'
                        }`}
                      >
                        {isOpen ? 'Now' : stepStatusLabel[state]}
                      </span>
                    </div>
                    <h3 className="mt-1 text-base font-semibold text-inverse-foreground">
                      {step.title}
                    </h3>
                  </div>
                </div>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 pl-[52px] text-sm leading-relaxed text-inverse-foreground/65">
                        {step.description}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>

              {index < processSteps.length - 1 && (
                <div
                  className="relative flex justify-center py-1"
                  aria-hidden="true"
                >
                  <span
                    className={`relative h-4 w-px overflow-hidden ${
                      connectorFilled ? 'bg-accent-light/35' : 'bg-white/10'
                    }`}
                  >
                    {flowProgress !== null && index === focusedIndex && (
                      <motion.span
                        className="absolute inset-x-0 top-0 h-1.5 w-full rounded-full bg-accent-light shadow-[0_0_8px_rgba(110,231,183,0.8)]"
                        initial={false}
                        animate={{ y: [0, 10, 0] }}
                        transition={{
                          duration: 0.9,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                      />
                    )}
                  </span>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {pinnedIndex !== null && (
        <p className="mt-4 text-center text-xs text-inverse-foreground/50">
          Viewing step {pinnedIndex + 1}. Tap again to resume the live flow.
        </p>
      )}
    </div>
  )
}

export default function ProcessFlowDiagram() {
  return (
    <>
      <DesktopProcessFlow />
      <MobileProcessFlow />
    </>
  )
}
