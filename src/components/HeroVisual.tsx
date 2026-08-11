import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { serviceIcons, IconCheck } from './Icons'
import { CodeTypewriter, ResearchDocumentTyping } from './HeroVisualTyping'

const ResearchIcon = serviceIcons.research
const WebIcon = serviceIcons.web

const SWAP_INTERVAL_MS = 10000

const swapSpring = {
  type: 'spring' as const,
  stiffness: 72,
  damping: 22,
  mass: 1,
}

function VisualCardHeader({
  icon: Icon,
  title,
  status,
  statusTone = 'accent',
  tags,
}: {
  icon: typeof ResearchIcon
  title: string
  status: string
  statusTone?: 'accent' | 'success'
  tags: string[]
}) {
  const statusStyles =
    statusTone === 'success'
      ? 'border-emerald-200/80 bg-emerald-50 text-emerald-700'
      : 'border-accent/20 bg-accent-muted/70 text-accent'

  const dotStyles =
    statusTone === 'success' ? 'bg-emerald-500' : 'bg-accent'

  return (
    <div className="rounded-lg border border-border/70 bg-gradient-to-br from-elevated-2/90 to-surface p-3 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/15 bg-accent-muted text-accent">
          <Icon className="h-4 w-4" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="text-xs font-semibold tracking-tight text-foreground">
              {title}
            </p>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusStyles}`}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span
                  className={`absolute inline-flex h-full w-full animate-ping rounded-full opacity-40 ${dotStyles}`}
                />
                <span
                  className={`relative inline-flex h-1.5 w-1.5 rounded-full ${dotStyles}`}
                />
              </span>
              {status}
            </span>
          </div>

          <div className="mt-2 flex flex-wrap gap-1">
            {tags.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-border/80 bg-elevated px-2 py-0.5 text-[10px] font-medium text-muted"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

const frontPose = {
  x: 0,
  y: 0,
  rotate: 2,
  scale: 1,
  opacity: 1,
  filter: 'blur(0px)',
}

const backPose = {
  x: 0,
  y: 24,
  rotate: -3,
  scale: 0.88,
  opacity: 0.38,
  filter: 'blur(5px)',
}

function swapTransition(isFront: boolean) {
  return {
    x: swapSpring,
    y: swapSpring,
    rotate: swapSpring,
    scale: swapSpring,
    filter: { duration: 1, ease: [0.4, 0, 0.2, 1] as const },
    opacity: { duration: 0.8, ease: [0.4, 0, 0.2, 1] as const },
    zIndex: { delay: isFront ? 0 : 0.7, duration: 0 },
  }
}

export default function HeroVisual() {
  const [devInFront, setDevInFront] = useState(false)
  const [swapKey, setSwapKey] = useState(0)

  useEffect(() => {
    const id = window.setInterval(() => {
      setDevInFront((prev) => !prev)
      setSwapKey((prev) => prev + 1)
    }, SWAP_INTERVAL_MS)

    return () => window.clearInterval(id)
  }, [])

  const researchInFront = !devInFront

  return (
    <div className="relative mx-auto w-full" aria-hidden="true">
      <motion.div
        className="absolute -inset-3 rounded-[1.5rem] bg-gradient-to-br from-accent/20 via-accent/5 to-transparent blur-2xl"
        animate={{ opacity: [0.45, 0.75, 0.45] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="relative overflow-hidden rounded-2xl border border-border/80 bg-elevated/90 shadow-xl shadow-foreground/8 backdrop-blur-md">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_0%,rgba(30,92,69,0.08),transparent_45%),radial-gradient(circle_at_80%_100%,rgba(30,92,69,0.06),transparent_40%)]"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
          aria-hidden="true"
        />

        <div className="flex items-center justify-between gap-3 border-b border-border/60 px-4 py-2.5 sm:px-5">
          <div className="flex items-center gap-1" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-amber-400/70" />
            <span className="h-2 w-2 rounded-full bg-accent/50" />
          </div>

          <div className="flex flex-col items-center gap-1.5">
            <div className="relative flex rounded-full border border-border bg-surface p-0.5 shadow-sm">
              <motion.span
                layout
                className="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-accent-muted shadow-sm"
                animate={{ x: devInFront ? '100%' : '0%' }}
                transition={{ type: 'spring', stiffness: 200, damping: 28 }}
                aria-hidden="true"
              />
              <span
                className={`relative z-10 px-2.5 py-0.5 type-eyebrow text-[0.65rem] transition-colors sm:px-3 ${
                  researchInFront ? 'text-accent' : 'text-muted'
                }`}
              >
                Research
              </span>
              <span
                className={`relative z-10 px-2.5 py-0.5 type-eyebrow text-[0.65rem] transition-colors sm:px-3 ${
                  devInFront ? 'text-accent' : 'text-muted'
                }`}
              >
                Development
              </span>
            </div>

            <div className="h-0.5 w-20 overflow-hidden rounded-full bg-border/80">
              <motion.div
                key={swapKey}
                className="h-full rounded-full bg-gradient-to-r from-accent/70 via-accent to-accent-light"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: SWAP_INTERVAL_MS / 1000,
                  ease: 'linear',
                }}
                style={{ transformOrigin: 'left' }}
              />
            </div>
          </div>

          <span className="type-label hidden sm:block">
            dNd
          </span>
        </div>

        <div className="relative px-5 py-6 sm:px-6">
          <div className="relative mb-2 min-h-[290px] sm:min-h-[310px]">
            <motion.div
              className={`absolute top-0 overflow-hidden rounded-xl border bg-surface p-4 will-change-transform ${
                researchInFront ? 'right-0 w-[96%]' : 'left-0 w-[90%] pointer-events-none'
              } ${
                researchInFront
                  ? 'border-accent/25 ring-2 ring-accent/10'
                  : 'border-border/50'
              }`}
              style={{
                boxShadow: researchInFront
                  ? '0 24px 56px rgba(20, 20, 20, 0.14), 0 0 0 1px rgba(30, 92, 69, 0.08)'
                  : '0 4px 16px rgba(20, 20, 20, 0.04)',
              }}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{
                ...(researchInFront ? frontPose : backPose),
                zIndex: researchInFront ? 20 : 10,
              }}
              transition={swapTransition(researchInFront)}
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-accent/70 via-accent/30 to-transparent"
                aria-hidden="true"
              />
              <div>
                <VisualCardHeader
                  icon={ResearchIcon}
                  title="Research Support"
                  status="In progress"
                  tags={['Editing', 'Review', 'Formatting']}
                />

                <ResearchDocumentTyping active={researchInFront} />

                <motion.div
                  className="mt-3 flex flex-wrap gap-1.5"
                  animate={{ opacity: researchInFront ? 1 : 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <span className="type-caption rounded-full bg-accent-muted px-2 py-0.5 font-medium text-accent">
                    Methodology
                  </span>
                  <span className="type-caption rounded-full border border-border bg-elevated px-2 py-0.5 font-medium text-muted">
                    Citations
                  </span>
                </motion.div>
              </div>
            </motion.div>

            <motion.div
              className={`absolute top-0 overflow-hidden rounded-xl border bg-surface p-4 will-change-transform ${
                devInFront ? 'right-0 w-[96%]' : 'left-0 w-[90%] pointer-events-none'
              } ${
                devInFront
                  ? 'border-accent/25 ring-2 ring-accent/10'
                  : 'border-border/50'
              }`}
              style={{
                boxShadow: devInFront
                  ? '0 24px 56px rgba(20, 20, 20, 0.14), 0 0 0 1px rgba(30, 92, 69, 0.08)'
                  : '0 4px 16px rgba(20, 20, 20, 0.04)',
              }}
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{
                ...(devInFront ? frontPose : backPose),
                zIndex: devInFront ? 20 : 10,
              }}
              transition={swapTransition(devInFront)}
            >
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent/30 to-accent/70"
                aria-hidden="true"
              />
              <div>
                <VisualCardHeader
                  icon={WebIcon}
                  title="Development"
                  status="Building"
                  statusTone="success"
                  tags={['Web', 'Mobile', 'UI/UX']}
                />

                <div className="mt-3 overflow-hidden rounded-lg border border-border/80 bg-[#1a1a1a] p-2.5 shadow-inner">
                  <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-2">
                    <div className="flex gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-red-400/80" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                      <span className="h-2 w-2 rounded-full bg-accent" />
                    </div>
                    <span className="type-label text-surface/40">
                      terminal
                    </span>
                  </div>
                  <CodeTypewriter active={devInFront} />
                </div>
              </div>
            </motion.div>

            <motion.div
              className="pointer-events-none absolute top-1/2 left-1/2 z-0 h-28 w-28 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/5 blur-2xl"
              animate={{
                scale: researchInFront ? [1, 1.15, 1] : [1.15, 1, 1.15],
                opacity: [0.4, 0.7, 0.4],
              }}
              transition={{ duration: SWAP_INTERVAL_MS / 1000, ease: 'easeInOut' }}
              aria-hidden="true"
            />
          </div>

          <div className="relative z-10 mt-8 grid gap-3 sm:grid-cols-2">
            <div
              className={`group rounded-lg border bg-surface/90 p-3.5 transition-colors hover:border-accent/25 hover:bg-accent-muted/20 ${
                researchInFront
                  ? 'border-accent/30 ring-1 ring-accent/10'
                  : 'border-border/80'
              }`}
            >
              <div className="flex items-center justify-between">
                <p className="type-eyebrow text-accent">
                  Research
                </p>
                <ResearchIcon className="h-3.5 w-3.5 text-accent/60 transition-colors group-hover:text-accent" />
              </div>
              <ul className="mt-2 space-y-1.5">
                {['Editing & formatting', 'Methodology review'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-muted">
                    <IconCheck className="h-3 w-3 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div
              className={`group rounded-lg border bg-surface/90 p-3.5 transition-colors hover:border-accent/25 hover:bg-accent-muted/20 ${
                devInFront
                  ? 'border-accent/30 ring-1 ring-accent/10'
                  : 'border-border/80'
              }`}
            >
              <div className="flex items-center justify-between">
                <p className="type-eyebrow text-accent">
                  Development
                </p>
                <WebIcon className="h-3.5 w-3.5 text-accent/60 transition-colors group-hover:text-accent" />
              </div>
              <ul className="mt-2 space-y-1.5">
                {['Websites & applications', 'UI/UX & custom systems'].map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-muted">
                    <IconCheck className="h-3 w-3 shrink-0 text-accent" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
