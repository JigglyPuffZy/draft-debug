import { useEffect, type ReactNode } from 'react'
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import { IconArrowRight, IconCheck, IconStar } from './Icons'
import AnimatedButton from './AnimatedButton'
import ViewWorkButton from './ViewWorkButton'
import HeroLens from './HeroLens'
import { portfolioProjects, projectFeedback } from '../data/content'

const ease = [0.22, 1, 0.36, 1] as const

type TickerIcon = (props: { className?: string }) => ReactNode

function svgIcon(children: ReactNode): TickerIcon {
  return function TickerSvg({ className = 'h-4 w-4' }) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    )
  }
}

const TickerConsult = svgIcon(
  <>
    <path d="M4 6a2 2 0 012-2h12a2 2 0 012 2v8a2 2 0 01-2 2H10l-4 4v-4H6a2 2 0 01-2-2V6z" />
    <path d="M8.5 9h7M8.5 12h4" />
  </>,
)
const TickerEdit = svgIcon(
  <>
    <path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z" />
    <path d="M14 3v5h5" />
    <path d="M9.5 16.5l4.8-4.8 1.5 1.5-4.8 4.8H9.5v-1.5z" />
  </>,
)
const TickerMethod = svgIcon(
  <>
    <path d="M9 3h6M10 3v6l-5 9a2 2 0 001.8 3h10.4a2 2 0 001.8-3l-5-9V3" />
    <path d="M7.5 15h9" />
  </>,
)
const TickerCitation = svgIcon(
  <>
    <path d="M5 5a2 2 0 012-2h11v15H7a2 2 0 00-2 2V5z" />
    <path d="M5 20a2 2 0 002 2h11v-4" />
    <path d="M9 8h5M9 11h3" />
  </>,
)
const TickerWebsite = svgIcon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.6 3.8 5.6 3.8 9s-1.3 6.4-3.8 9c-2.5-2.6-3.8-5.6-3.8-9S9.5 5.6 12 3z" />
  </>,
)
const TickerWebApp = svgIcon(
  <>
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 8.5h18M6 6.25h.01M8.5 6.25h.01" />
    <path d="M10 12.5l-2 2 2 2M14 12.5l2 2-2 2" />
  </>,
)
const TickerMobile = svgIcon(
  <>
    <rect x="7" y="2.5" width="10" height="19" rx="2.2" />
    <path d="M10.5 5.5h3M11 18.5h2" />
  </>,
)
const TickerDesign = svgIcon(
  <>
    <path d="M12 3l7 7-3.5 8.5h-7L5 10l7-7z" />
    <circle cx="12" cy="11" r="1.6" />
    <path d="M12 3v6.4M8.5 21h7" />
  </>,
)
const TickerDashboard = svgIcon(
  <>
    <rect x="3" y="3" width="8" height="10" rx="1.5" />
    <rect x="13" y="3" width="8" height="6" rx="1.5" />
    <rect x="13" y="11" width="8" height="10" rx="1.5" />
    <rect x="3" y="15" width="8" height="6" rx="1.5" />
  </>,
)
const TickerSystem = svgIcon(
  <>
    <ellipse cx="12" cy="5.5" rx="7.5" ry="2.5" />
    <path d="M4.5 5.5v6c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-6" />
    <path d="M4.5 11.5v6c0 1.4 3.4 2.5 7.5 2.5s7.5-1.1 7.5-2.5v-6" />
  </>,
)

const marqueeItems: { label: string; icon: TickerIcon }[] = [
  { label: 'Research consultation', icon: TickerConsult },
  { label: 'Paper editing', icon: TickerEdit },
  { label: 'Methodology review', icon: TickerMethod },
  { label: 'Citation formatting', icon: TickerCitation },
  { label: 'Business websites', icon: TickerWebsite },
  { label: 'Web applications', icon: TickerWebApp },
  { label: 'Mobile apps', icon: TickerMobile },
  { label: 'UI/UX design', icon: TickerDesign },
  { label: 'Dashboards', icon: TickerDashboard },
  { label: 'Custom systems', icon: TickerSystem },
]

const avgRating =
  projectFeedback.reduce((sum, item) => sum + item.rating, 0) /
  Math.max(projectFeedback.length, 1)

function IconTrophy({ className = 'h-3.5 w-3.5' }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M8 4h8v5a4 4 0 01-8 0V4z" />
      <path d="M8 6H5a3 3 0 003 4M16 6h3a3 3 0 01-3 4M12 13v4M8.5 20h7M10 17h4" />
    </svg>
  )
}

type Stat = {
  value: number
  decimals?: number
  suffix?: string
  label: string
  badge: ReactNode
}

const stats: Stat[] = [
  {
    value: portfolioProjects.length,
    label: 'Projects shipped',
    badge: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent-muted text-accent">
        <IconCheck className="h-3.5 w-3.5" />
      </span>
    ),
  },
  {
    value: projectFeedback.filter((item) => item.achievement).length,
    label: 'Fair placements',
    badge: (
      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-accent-muted text-accent">
        <IconTrophy />
      </span>
    ),
  },
  {
    value: avgRating,
    decimals: 1,
    suffix: '/5',
    label: 'Client rating',
    badge: (
      <span className="flex h-6 items-center gap-px text-accent" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((i) => (
          <IconStar key={i} className="h-3 w-3" />
        ))}
      </span>
    ),
  },
]

function CountUp({ value, decimals = 0, delay }: { value: number; decimals?: number; delay: number }) {
  const reduced = useReducedMotion()
  const mv = useMotionValue(reduced ? value : 0)
  const text = useTransform(mv, (v) => v.toFixed(decimals))

  useEffect(() => {
    if (reduced) return
    const controls = animate(mv, value, { duration: 1.4, ease, delay })
    return () => controls.stop()
  }, [mv, value, delay, reduced])

  return <motion.span>{text}</motion.span>
}

function StatsStrip() {
  return (
    <dl className="relative mt-auto hidden overflow-hidden rounded-2xl border border-border/80 bg-elevated/80 shadow-[0_12px_32px_-18px_rgba(20,20,20,0.25)] backdrop-blur lg:grid lg:grid-cols-3 [@media(max-height:760px)]:!hidden">
      <span
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
        aria-hidden="true"
      />
      {stats.map((stat, i) => (
        <div
          key={stat.label}
          className={`group relative flex min-w-0 flex-col gap-2 px-3.5 py-3.5 xl:px-4 transition-colors duration-300 hover:bg-accent-muted/40 ${
            i > 0 ? 'border-l border-border/70' : ''
          }`}
        >
          <dd aria-hidden="true">{stat.badge}</dd>
          <dd className="flex items-baseline gap-0.5 text-[1.75rem] leading-none font-semibold tracking-tight text-foreground tabular-nums">
            <CountUp value={stat.value} decimals={stat.decimals} delay={0.9 + i * 0.12} />
            {stat.suffix && (
              <span className="text-sm font-medium text-muted">{stat.suffix}</span>
            )}
          </dd>
          <dt className="order-last text-[10px] leading-[1.35] font-semibold tracking-[0.08em] text-balance text-muted uppercase">
            {stat.label}
          </dt>
        </div>
      ))}
    </dl>
  )
}

/** Each word rises out of its own mask. */
function RisingWords({
  text,
  delay,
  wordClassName = '',
}: {
  text: string
  delay: number
  wordClassName?: string
}) {
  const reduced = useReducedMotion()
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span
          key={`${word}-${i}`}
          className="-mb-[0.2em] inline-block overflow-hidden pt-[0.04em] pb-[0.2em] align-bottom"
        >
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={reduced ? false : { y: '110%', rotate: 4 }}
            animate={{ y: '0%', rotate: 0 }}
            transition={{ duration: 0.9, ease, delay: delay + i * 0.08 }}
          >
            {word}
          </motion.span>
          {' '}
        </span>
      ))}
    </>
  )
}

function SpinningBadge() {
  const reduced = useReducedMotion()
  return (
    <a
      href="#about"
      className="group relative hidden h-28 w-28 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 lg:flex xl:h-32 xl:w-32"
      aria-label="Scroll to About"
    >
      <motion.svg
        viewBox="0 0 120 120"
        className="absolute inset-0 h-full w-full"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 22, ease: 'linear', repeat: Infinity }}
        aria-hidden="true"
      >
        <defs>
          <path
            id="hero-badge-circle"
            d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"
          />
        </defs>
        <text className="fill-muted text-[10.5px] font-semibold tracking-[0.28em] uppercase">
          <textPath href="#hero-badge-circle">
            Draft · Debug · Deliver · Draft · Debug · Deliver ·
          </textPath>
        </text>
      </motion.svg>
      <span className="relative flex h-12 w-12 items-center justify-center rounded-full bg-accent text-inverse-foreground shadow-lg shadow-accent/30 transition-transform duration-500 group-hover:scale-110 xl:h-14 xl:w-14">
        <IconArrowRight className="h-5 w-5 rotate-90 transition-transform duration-500 group-hover:translate-y-0.5" />
      </span>
    </a>
  )
}

export default function Hero() {
  const reduced = useReducedMotion()

  return (
    <section
      id="home"
      className="relative flex h-[100svh] min-h-[600px] flex-col overflow-hidden pt-[76px] sm:pt-[84px]"
      aria-labelledby="hero-heading"
    >
      {/* backdrop */}
      <div
        className="absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_80%_70%_at_50%_30%,black,transparent)]"
        aria-hidden="true"
      />
      <div className="hero-gradient pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-32 right-[-10%] h-[560px] w-[560px] rounded-full bg-glow blur-3xl"
        aria-hidden="true"
      />

      <div className="container-narrow relative flex min-h-0 flex-1 flex-col px-4 pb-[clamp(0.75rem,2vh,1.25rem)] sm:px-8 lg:px-12">
        {/* top rail */}
        <motion.div
          className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-3"
          initial={reduced ? false : { opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-elevated/80 px-3 py-1 text-xs font-medium text-foreground/80 shadow-sm backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Booking new projects
          </span>
          <div className="type-label hidden items-center gap-4 text-[11px] min-[420px]:flex">
            <span>
              <span className="text-accent">(01)</span> Research
            </span>
            <span className="h-px w-6 bg-border" aria-hidden="true" />
            <span>
              <span className="text-accent">(02)</span> Development
            </span>
          </div>
        </motion.div>

        {/* headline */}
        <div className="relative mt-[clamp(0.75rem,2.4vh,1.75rem)] shrink-0">
          <h1
            id="hero-heading"
            className="min-w-0 text-[clamp(2.1rem,min(7vw,8.6vh),5.6rem)] font-semibold leading-[0.98] tracking-[-0.035em] text-foreground lg:whitespace-nowrap"
          >
            <span className="block">
              <RisingWords text="Draft your work." delay={0.1} />
            </span>
            <span className="relative inline-block lg:ml-[7%]">
              <RisingWords
                text="Debug the details."
                delay={0.35}
                wordClassName="-mb-[0.15em] bg-gradient-to-r from-accent to-accent-light bg-clip-text pb-[0.15em] text-transparent"
              />
              <svg
                className="pointer-events-none absolute -bottom-1 right-[0.3em] hidden h-4 w-[42%] sm:block"
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <motion.path
                  d="M2 14 C 60 4, 140 4, 200 10 S 280 16, 298 6"
                  fill="none"
                  stroke="var(--theme-accent-light)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={reduced ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 0.55 }}
                  transition={{ duration: 1, ease, delay: 1.05 }}
                />
              </svg>
            </span>
          </h1>

          <motion.div
            initial={reduced ? false : { opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease, delay: 0.6 }}
            className="absolute top-0 right-0"
          >
            <SpinningBadge />
          </motion.div>
        </div>

        {/* body */}
        <div className="mt-[clamp(0.75rem,2.4vh,1.75rem)] flex min-h-0 flex-1 flex-col gap-[clamp(1rem,2.5vh,1.75rem)] lg:grid lg:grid-cols-12 lg:grid-rows-[minmax(0,1fr)] lg:gap-12">
          <motion.div
            className="flex shrink-0 flex-col lg:col-span-4 lg:min-h-0"
            initial={reduced ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease, delay: 0.55 }}
          >
            <p className="max-w-md text-[15px] leading-relaxed text-muted sm:text-lg sm:leading-8">
              A small studio for{' '}
              <span className="font-medium text-foreground">research support</span> and{' '}
              <span className="font-medium text-foreground">development work</span>.
              Papers, websites, and apps — done with care.
            </p>

            <div className="mt-[clamp(1rem,2.8vh,2rem)] flex w-full flex-col gap-2.5 whitespace-nowrap min-[420px]:flex-row lg:flex-col lg:gap-3">
              <AnimatedButton
                as="a"
                href="#contact"
                variant="primary"
                size="lg"
                className="w-full min-[420px]:w-auto lg:w-full"
              >
                Start a Project
                <IconArrowRight className="h-4 w-4" />
              </AnimatedButton>
              <ViewWorkButton href="#portfolio" className="min-[420px]:w-auto lg:w-full" />
            </div>

            <StatsStrip />
          </motion.div>

          <motion.div
            className="flex min-h-[150px] min-w-0 flex-1 flex-col lg:col-span-8 lg:min-h-0"
            initial={reduced ? false : { opacity: 0, y: 40, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.1, ease, delay: 0.45 }}
          >
            <HeroLens />
          </motion.div>
        </div>
      </div>

      {/* service ticker */}
      <div
        className="container-narrow relative shrink-0 px-4 pb-[clamp(0.9rem,2.8vh,1.75rem)] sm:px-8 lg:px-12"
        aria-hidden="true"
      >
        <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-elevated/80 py-[clamp(0.5rem,1.2vh,0.75rem)] shadow-[0_10px_30px_-18px_rgba(20,20,20,0.3)] backdrop-blur">
        <div className="[mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
        <div className="flex w-max animate-marquee items-center">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {marqueeItems.map(({ label, icon: Icon }) => (
                <span
                  key={`${copy}-${label}`}
                  className="flex items-center gap-2.5 pr-9 text-sm font-medium tracking-tight text-foreground/70 sm:pr-12 sm:text-[15px]"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-accent/15 bg-accent-muted text-accent">
                    <Icon className="h-4 w-4" />
                  </span>
                  {label}
                </span>
              ))}
            </div>
          ))}
        </div>
        </div>
        </div>
      </div>
    </section>
  )
}
