import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import type { PortfolioProject } from '../data/content'
import { IconArrowRight, IconClose, IconLock, serviceIcons } from './Icons'

const ease = [0.22, 1, 0.36, 1] as const

/** Full-screen viewer for a project's previews. */
export default function PortfolioLightbox({
  project,
  onClose,
}: {
  project: PortfolioProject | null
  onClose: () => void
}) {
  return (
    <AnimatePresence>
      {project && <LightboxDialog key={project.id} project={project} onClose={onClose} />}
    </AnimatePresence>
  )
}

function LightboxDialog({
  project,
  onClose,
}: {
  project: PortfolioProject
  onClose: () => void
}) {
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const closeRef = useRef<HTMLButtonElement>(null)
  const image = project.images[index] ?? project.images[0]
  const locked = project.locked || image?.locked || !image?.src

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') setIndex((i) => Math.min(project.images.length - 1, i + 1))
      if (e.key === 'ArrowLeft') setIndex((i) => Math.max(0, i - 1))
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
      previous?.focus?.()
    }
  }, [onClose, project.images.length])

  return (
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center p-3 sm:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pf-lightbox-title"
    >
      <button
        type="button"
        className="absolute inset-0 cursor-default bg-inverse/85 backdrop-blur-xl"
        onClick={onClose}
        aria-label="Close preview"
        tabIndex={-1}
      />

      <motion.div
        className="relative w-full max-w-5xl"
        initial={reduced ? false : { opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={reduced ? { opacity: 0 } : { opacity: 0, y: 20, scale: 0.98 }}
        transition={{ duration: 0.45, ease }}
      >
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3 text-inverse-foreground">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.16em] text-inverse-foreground/55 uppercase">
              {project.type}
            </p>
            <h3
              id="pf-lightbox-title"
              className="mt-1 text-2xl font-semibold tracking-[-0.03em] sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>
          <div className="flex items-center gap-2">
            {project.images.length > 1 && (
              <div
                className="flex rounded-full border border-white/15 bg-white/5 p-0.5"
                role="tablist"
                aria-label="Preview platform"
              >
                {project.images.map((img, i) => {
                  const Icon = img.label === 'Mobile' ? serviceIcons.mobile : serviceIcons.web
                  const active = i === index
                  return (
                    <button
                      key={img.label}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setIndex(i)}
                      className={`relative flex min-h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light ${
                        active ? 'text-foreground' : 'text-white/70 hover:text-white'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="pf-lightbox-tab"
                          className="absolute inset-0 rounded-full bg-elevated"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          aria-hidden="true"
                        />
                      )}
                      <Icon className="relative z-10 h-3.5 w-3.5" />
                      <span className="relative z-10">{img.label}</span>
                    </button>
                  )
                })}
              </div>
            )}
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light"
            >
              <IconClose className="h-5 w-5" />
            </button>
          </div>
        </div>

        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-inverse shadow-2xl">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={index}
              initial={reduced ? false : { opacity: 0, scale: 1.02 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35, ease }}
              className="relative"
            >
              {image?.src && !locked ? (
                <img
                  src={image.src}
                  alt={image.alt}
                  className="max-h-[72vh] w-full object-contain"
                />
              ) : (
                <div className="flex aspect-[5/3] items-center justify-center text-center text-white">
                  <div className="max-w-xs px-6">
                    <IconLock className="mx-auto h-8 w-8 text-accent-light" />
                    <p className="mt-3 font-semibold">Preview locked</p>
                    <p className="mt-1 text-sm text-white/70">
                      {project.lockedReason ?? image?.lockedReason ?? 'Not available publicly.'}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-sm leading-relaxed text-inverse-foreground/70">
            {project.description}
          </p>
          <a
            href="#contact"
            onClick={onClose}
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent-light px-5 py-2.5 text-sm font-semibold text-inverse-foreground transition-colors hover:bg-accent"
          >
            Discuss a similar project
            <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
      </motion.div>
    </motion.div>
  )
}
