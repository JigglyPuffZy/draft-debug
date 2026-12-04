import { useState, type PointerEvent } from 'react'
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import type { PortfolioPlatformPreview, PortfolioProject } from '../data/content'
import { IconLock, serviceIcons } from './Icons'

const ease = [0.22, 1, 0.36, 1] as const

function PlatformIcon({ label, className }: { label: string; className?: string }) {
  const Icon = label === 'Mobile' ? serviceIcons.mobile : serviceIcons.web
  return <Icon className={className} />
}

function LockedCard({
  image,
  reason,
  accent,
}: {
  image: PortfolioPlatformPreview
  reason?: string
  accent: string
}) {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        background: `radial-gradient(circle at 50% 0%, ${accent}55 0%, ${accent}14 50%, #141414 100%)`,
      }}
    >
      <div className="max-w-[16rem] px-5 text-center">
        <div className="relative mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
          <PlatformIcon label={image.label} className="h-5 w-5 text-white/85" />
          <span className="absolute -right-1.5 -bottom-1.5 flex h-6 w-6 items-center justify-center rounded-lg bg-accent text-white shadow-lg">
            <IconLock className="h-3 w-3" />
          </span>
        </div>
        <p className="text-sm font-semibold text-white">{image.label} preview locked</p>
        <p className="mt-1.5 text-xs leading-relaxed text-white/70">
          {reason ?? image.lockedReason ?? 'Not available in the public portfolio.'}
        </p>
      </div>
    </div>
  )
}

/** One floating screenshot card inside the stage. */
function ShotCard({
  project,
  image,
  priority,
}: {
  project: PortfolioProject
  image: PortfolioPlatformPreview
  priority?: boolean
}) {
  const locked = project.locked || image.locked || !image.src
  return (
    <div className="relative aspect-[5/3] overflow-hidden rounded-xl bg-inverse shadow-[0_40px_80px_-30px_rgba(0,0,0,0.75),0_0_0_1px_rgba(255,255,255,0.12)] sm:rounded-2xl">
      {image.src && (
        <img
          src={image.src}
          alt={image.alt}
          className={`absolute inset-0 h-full w-full object-cover ${
            locked ? 'scale-105 blur-sm brightness-[0.5]' : ''
          }`}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          draggable={false}
        />
      )}
      {locked && (
        <LockedCard image={image} reason={project.lockedReason} accent={project.accent} />
      )}
      {/* glass sheen */}
      <span
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent"
        aria-hidden="true"
      />
      <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/45 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-md">
        <PlatformIcon label={image.label} className="h-3 w-3" />
        {image.label}
      </span>
    </div>
  )
}

/**
 * Premium gallery stage for a project: accent-tinted backdrop, layered
 * screenshot cards with pointer parallax, crossfade between projects and a
 * cursor-following "View" pill. The whole stage is a button that opens the
 * lightbox.
 */
export default function PortfolioVisual({
  project,
  indexLabel,
  onOpen,
  compact = false,
  priority = false,
}: {
  project: PortfolioProject
  indexLabel: string
  onOpen?: () => void
  compact?: boolean
  priority?: boolean
}) {
  const reduced = useReducedMotion()
  const [hover, setHover] = useState(false)

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 120, damping: 20 })
  const sy = useSpring(my, { stiffness: 120, damping: 20 })

  const backX = useTransform(sx, (v) => v * -14)
  const backY = useTransform(sy, (v) => v * -10)
  const frontX = useTransform(sx, (v) => v * 26)
  const frontY = useTransform(sy, (v) => v * 20)
  const glowX = useTransform(sx, (v) => `${50 + v * 30}%`)

  const pillX = useMotionValue(0)
  const pillY = useMotionValue(0)
  const spx = useSpring(pillX, { stiffness: 400, damping: 32 })
  const spy = useSpring(pillY, { stiffness: 400, damping: 32 })

  const interactive = !compact && !reduced

  const onMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (!interactive || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
    pillX.set(e.clientX - r.left)
    pillY.set(e.clientY - r.top)
  }

  const [primary, secondary] = project.images
  const layered = Boolean(secondary)

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerMove={onMove}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => {
        setHover(false)
        mx.set(0)
        my.set(0)
      }}
      aria-label={`Open ${project.title} preview`}
      className={`group relative block w-full rounded-[28px] bg-gradient-to-br from-white/70 via-border to-accent/30 p-px text-left shadow-[0_50px_100px_-40px_rgba(20,20,20,0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-offset-4 focus-visible:ring-offset-surface ${
        interactive ? 'cursor-none' : ''
      }`}
    >
      <div
        className={`relative overflow-hidden rounded-[27px] bg-inverse ${
          compact ? 'aspect-[4/3]' : 'aspect-[16/11]'
        }`}
      >
        {/* accent backdrop — crossfades per project */}
        <AnimatePresence initial={false}>
          <motion.div
            key={project.id}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease }}
            aria-hidden="true"
          >
            <motion.div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(90% 80% at var(--gx) 0%, ${project.accent}aa 0%, ${project.accent}33 40%, transparent 75%)`,
                ['--gx' as string]: interactive ? glowX : '50%',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: `radial-gradient(60% 60% at 100% 100%, ${project.accent}40, transparent 70%)`,
              }}
            />
          </motion.div>
        </AnimatePresence>
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.08] [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)] [background-size:44px_44px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_40%,black,transparent)]"
          aria-hidden="true"
        />

        {/* layered shots */}
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={project.id}
            className="absolute inset-0"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 40, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: -24, scale: 0.98 }}
            transition={{ duration: reduced ? 0.2 : 0.7, ease }}
          >
            {primary && (
              <motion.div
                className={`absolute ${
                  layered
                    ? 'top-[11%] left-[6%] w-[72%]'
                    : 'top-1/2 left-1/2 w-[84%] -translate-x-1/2 -translate-y-1/2'
                }`}
                style={interactive ? { x: backX, y: backY } : undefined}
              >
                <ShotCard project={project} image={primary} priority={priority} />
              </motion.div>
            )}
            {secondary && (
              <motion.div
                className="absolute right-[5%] bottom-[9%] w-[46%]"
                initial={reduced ? false : { opacity: 0, x: 30, rotate: 4 }}
                animate={{ opacity: 1, x: 0, rotate: 2 }}
                transition={{ duration: 0.8, ease, delay: 0.15 }}
              >
                <motion.div style={interactive ? { x: frontX, y: frontY } : undefined}>
                  <ShotCard project={project} image={secondary} />
                </motion.div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* top bar */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex items-center justify-between p-3 sm:p-4">
          <span className="rounded-full border border-white/15 bg-black/35 px-2.5 py-1 font-mono text-[10px] text-white/75 backdrop-blur-md">
            {indexLabel}
          </span>
          <span
            className="h-2 w-2 rounded-full shadow-[0_0_0_4px_rgba(255,255,255,0.08)]"
            style={{ backgroundColor: project.accent }}
            aria-hidden="true"
          />
        </div>

        {/* cursor "View" pill */}
        {interactive && (
          <motion.span
            className="pointer-events-none absolute top-0 left-0 z-20 -translate-x-1/2 -translate-y-1/2"
            style={{ x: spx, y: spy }}
            aria-hidden="true"
          >
            <motion.span
              className="flex h-20 w-20 items-center justify-center rounded-full bg-elevated/90 text-xs font-semibold tracking-[0.14em] text-foreground uppercase shadow-2xl backdrop-blur-md"
              initial={false}
              animate={{ scale: hover ? 1 : 0, opacity: hover ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 26 }}
            >
              View
            </motion.span>
          </motion.span>
        )}

        {/* touch / keyboard affordance */}
        {!interactive && (
          <span className="pointer-events-none absolute right-3 bottom-3 z-10 rounded-full border border-white/20 bg-black/45 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md">
            {compact ? 'Tap to view' : 'View preview'}
          </span>
        )}
      </div>
    </button>
  )
}
