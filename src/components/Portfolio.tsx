import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { portfolioProjects, type PortfolioPlatformPreview, type PortfolioProject } from '../data/content'
import { IconArrowRight, IconCheck, IconLock, serviceIcons } from './Icons'
import SectionHeader from './SectionHeader'

type Filter = 'all' | 'development' | 'research'

const filters: {
  label: string
  shortLabel: string
  value: Filter
  icon: typeof serviceIcons.web
  description: string
}[] = [
  {
    label: 'All projects',
    shortLabel: 'All',
    value: 'all',
    icon: serviceIcons.custom,
    description: 'Research support and software development',
  },
  {
    label: 'Development',
    shortLabel: 'Dev',
    value: 'development',
    icon: serviceIcons.web,
    description: 'Apps, websites, and dashboards',
  },
  {
    label: 'Research Support',
    shortLabel: 'Research',
    value: 'research',
    icon: serviceIcons.research,
    description: 'Editing, methodology, and documentation',
  },
]

const panelMotion = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
}

function parseTechTags(tech: string): string[] {
  return tech
    .split('·')
    .map((tag) => tag.trim())
    .filter(Boolean)
}

function getDefaultPlatformIndex(images: PortfolioPlatformPreview[]): number {
  const previewIndex = images.findIndex((item) => item.src)
  return previewIndex >= 0 ? previewIndex : 0
}

function PlatformLockedSlide({
  platform,
  reason,
  accent,
}: {
  platform: string
  reason?: string
  accent: string
}) {
  const isMobile = platform.toLowerCase().includes('mobile')
  const PlatformIcon = isMobile ? serviceIcons.mobile : serviceIcons.web

  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        background: `radial-gradient(circle at top, ${accent}28 0%, ${accent}08 45%, #0f172a 100%)`,
      }}
    >
      <div className="mx-auto max-w-xs px-6 text-center">
        <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center">
          <span
            className="absolute inset-0 rounded-2xl border border-white/10 bg-white/10"
            aria-hidden="true"
          />
          <PlatformIcon className="relative h-7 w-7 text-white/85" />
          <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-lg border border-white/20 bg-accent text-white shadow-lg">
            <IconLock className="h-3.5 w-3.5" />
          </span>
        </div>
        <p className="text-sm font-semibold text-white">{platform} preview locked</p>
        <p className="mt-2 text-xs leading-relaxed text-white/70 sm:text-sm">
          {reason ?? 'This view is not available in the public portfolio.'}
        </p>
      </div>
    </div>
  )
}

function PlatformToggle({
  images,
  activeIndex,
  onChange,
  layoutId,
}: {
  images: PortfolioPlatformPreview[]
  activeIndex: number
  onChange: (index: number) => void
  layoutId: string
}) {
  const WebIcon = serviceIcons.web
  const MobileIcon = serviceIcons.mobile

  return (
    <div
      className="relative flex shrink-0 rounded-full border border-white/20 bg-black/40 p-0.5 backdrop-blur-md sm:p-1"
      role="tablist"
      aria-label="Switch between web and mobile preview"
      onClick={(event) => event.stopPropagation()}
    >
      {images.map((item, index) => {
        const isActive = activeIndex === index
        const isMobile = item.label.toLowerCase().includes('mobile')
        const Icon = isMobile ? MobileIcon : WebIcon

        return (
          <button
            key={item.label}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-label={`View ${item.label} version${item.locked || !item.src ? ' (limited preview)' : ''}`}
            onClick={() => onChange(index)}
            className={`relative flex min-h-9 min-w-9 items-center justify-center gap-1 rounded-full px-2.5 py-2 text-[11px] font-semibold transition-colors sm:min-h-0 sm:min-w-0 sm:px-3.5 sm:py-1.5 sm:text-xs ${
              isActive ? 'text-foreground' : 'text-white/75 hover:text-white'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId={layoutId}
                className="absolute inset-0 rounded-full bg-white shadow-sm"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                aria-hidden="true"
              />
            )}
            <Icon className="relative z-10 h-3.5 w-3.5" />
            <span className="relative z-10 hidden sm:inline">{item.label}</span>
          </button>
        )
      })}
    </div>
  )
}

function ProjectVisual({
  projectId,
  title,
  accent,
  category,
  images,
  locked,
  lockedReason,
}: {
  projectId: string
  title: string
  accent: string
  category: 'development' | 'research'
  images: PortfolioPlatformPreview[]
  locked?: boolean
  lockedReason?: string
}) {
  const previewableImages = images.filter((item) => item.src)
  const showPlatformToggle = previewableImages.length > 1
  const [activeIndex, setActiveIndex] = useState(() => getDefaultPlatformIndex(images))
  const Icon = category === 'development' ? serviceIcons.web : serviceIcons.research
  const activeImage = images[activeIndex] ?? images[0]
  const hasPreviewImage = Boolean(activeImage?.src)
  const TopBadgeIcon =
    activeImage?.label === 'Mobile' ? serviceIcons.mobile : serviceIcons.web

  return (
    <div className="relative aspect-[16/10] overflow-hidden sm:aspect-[5/3]">
      <AnimatePresence mode="wait">
        {hasPreviewImage ? (
          <motion.img
            key={activeImage.src}
            src={activeImage.src}
            alt={activeImage.alt}
            initial={{ opacity: 0, scale: locked ? 1.05 : 1.03 }}
            animate={{ opacity: 1, scale: locked ? 1.05 : 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 h-full w-full object-cover object-[center_top] sm:object-center ${
              locked ? 'scale-105 blur-sm brightness-[0.55] saturate-75' : ''
            }`}
            loading="lazy"
            decoding="async"
          />
        ) : (
          <motion.div
            key={`locked-${activeImage?.label ?? 'project'}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0"
          >
            <PlatformLockedSlide
              platform={activeImage?.label ?? 'Project'}
              reason={lockedReason ?? activeImage?.lockedReason}
              accent={accent}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {locked && hasPreviewImage && (
        <div className="absolute inset-0 flex items-center justify-center bg-[#0f172a]/45 backdrop-blur-[1px]">
          <div className="mx-auto max-w-xs px-6 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-accent text-white shadow-lg shadow-accent/30">
              <IconLock className="h-6 w-6" />
            </div>
            <p className="text-sm font-semibold text-white">Preview locked</p>
            <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
              {lockedReason ?? 'This preview is not available in the public portfolio.'}
            </p>
          </div>
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f172a]/90 via-[#0f172a]/20 to-transparent"
        aria-hidden="true"
      />

      <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-2 p-3 sm:gap-3 sm:p-5">
        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-white backdrop-blur-sm sm:h-10 sm:w-10">
          <Icon className="h-4 w-4" />
        </span>

        {showPlatformToggle ? (
          <PlatformToggle
            images={images}
            activeIndex={activeIndex}
            onChange={setActiveIndex}
            layoutId={`portfolio-platform-${projectId}`}
          />
        ) : locked ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
            <IconLock className="h-3.5 w-3.5" />
            Locked
          </span>
        ) : (
          <span className="rounded-full border border-white/20 bg-white/15 px-3 py-1 text-[10px] font-semibold tracking-[0.12em] text-white uppercase backdrop-blur-sm">
            <span className="inline-flex items-center gap-1.5">
              <TopBadgeIcon className="h-3.5 w-3.5" />
              {activeImage.label}
            </span>
          </span>
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 sm:p-5">
        <p className="text-[10px] font-semibold tracking-[0.14em] text-white/75 uppercase sm:text-[11px]">
          {locked
            ? 'Private preview'
            : hasPreviewImage
              ? `${activeImage.label} preview`
              : `${activeImage.label} locked`}
        </p>
        <h3 className="mt-1 text-lg font-semibold tracking-tight text-white sm:mt-1.5 sm:text-2xl">
          {title}
        </h3>
      </div>
    </div>
  )
}

function ProjectCard({
  project,
  index,
}: {
  project: PortfolioProject
  index: number
}) {
  const tags = parseTechTags(project.tech)

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.22, 1, 0.36, 1] }}
      className="group overflow-hidden rounded-2xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/8 sm:rounded-3xl"
    >
      <ProjectVisual
        projectId={project.id}
        title={project.title}
        accent={project.accent}
        category={project.category}
        images={project.images}
        locked={project.locked}
        lockedReason={project.lockedReason}
      />

      <div className="border-t border-border/80 bg-gradient-to-b from-white to-elevated/40 p-4 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="rounded-lg px-2.5 py-1 text-[10px] font-semibold sm:text-[11px]"
            style={{
              backgroundColor: `${project.accent}12`,
              color: project.accent,
            }}
          >
            {project.type}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:mt-4 sm:text-[0.95rem]">
          {project.description}
        </p>

        <ul className="mt-3 flex flex-wrap gap-1.5 sm:mt-4">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-lg border border-border/70 bg-elevated/60 px-2 py-0.5 text-[10px] font-medium text-foreground/75 sm:px-2.5 sm:py-1 sm:text-[11px]"
            >
              {tag}
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="mt-4 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-accent transition-colors group-hover:text-accent-light sm:mt-5"
        >
          Discuss a similar project
          <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </a>
      </div>
    </motion.article>
  )
}

function ResearchSupportPanel() {
  return (
    <motion.div
      {...panelMotion}
      className="relative overflow-hidden rounded-2xl border border-accent/15 bg-gradient-to-br from-accent-muted/30 via-white to-elevated/60 p-5 sm:p-6"
    >
      <div className="grid items-center gap-6 lg:grid-cols-2 lg:gap-8">
        <div className="relative overflow-hidden rounded-2xl border border-border bg-white shadow-md">
          <div className="relative aspect-[3/4] w-full sm:aspect-[4/5]">
            <img
              src="/portfolio/quiz-whirl-research-paper.png"
              alt=""
              aria-hidden="true"
              className="absolute inset-0 h-full w-full scale-105 object-cover object-top blur-md brightness-[0.55] saturate-75"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-[#0f172a]/45 backdrop-blur-[2px]">
              <div className="mx-auto max-w-xs px-6 text-center">
                <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-accent text-white shadow-lg shadow-accent/30">
                  <IconLock className="h-6 w-6" />
                </div>
                <p className="text-sm font-semibold text-white">Research paper locked</p>
                <p className="mt-2 text-xs leading-relaxed text-white/75 sm:text-sm">
                  Client research work stays confidential to protect academic integrity and privacy.
                </p>
              </div>
            </div>
          </div>
          <p className="flex items-center justify-center gap-1.5 border-t border-border bg-elevated/50 px-4 py-2.5 text-center text-xs font-medium text-muted">
            <IconLock className="h-3.5 w-3.5" />
            Private preview
          </p>
        </div>

        <div className="text-left">
          <p className="type-eyebrow text-accent">Research support</p>
          <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
            Papers, editing, and academic guidance
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
            From capstone papers to journal-ready manuscripts — we help with editing, formatting,
            methodology review, and documentation so your research reads clearly and meets academic
            standards.
          </p>

          <ul className="mt-5 space-y-2.5">
            {[
              'Paper editing and revision',
              'Citation and formatting',
              'Methodology review',
              'Technical documentation',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-foreground/85">
                <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#services"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-medium text-inverse-foreground shadow-sm transition-all hover:bg-accent-light"
            >
              View research services
              <IconArrowRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:border-accent/30 hover:text-accent"
            >
              Request information
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

function PortfolioFilters({
  filter,
  onChange,
  counts,
}: {
  filter: Filter
  onChange: (value: Filter) => void
  counts: Record<Filter, number>
}) {
  return (
    <div
      className="grid w-full grid-cols-3 gap-1 rounded-2xl border border-border bg-elevated p-1 shadow-sm sm:mx-auto sm:max-w-2xl sm:gap-1.5 sm:p-1.5"
      role="tablist"
      aria-label="Filter portfolio projects"
    >
      {filters.map((item) => {
        const isActive = filter === item.value
        const Icon = item.icon
        const isResearch = item.value === 'research'

        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(item.value)}
            className={`relative flex min-h-11 flex-col items-center justify-center gap-1 rounded-xl px-1.5 py-2.5 text-center transition-colors sm:min-h-[4.5rem] sm:gap-1.5 sm:px-4 sm:py-3 ${
              isActive ? 'text-foreground' : 'text-muted hover:text-foreground/80'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="portfolio-tab-pill"
                className="absolute inset-0 rounded-xl border border-accent/20 bg-white shadow-sm"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                aria-hidden="true"
              />
            )}
            <span className="relative z-10 flex flex-col items-center gap-1">
              <Icon
                className={`h-4 w-4 shrink-0 ${isActive ? 'text-accent' : 'text-accent/55'}`}
              />
              <span className="text-xs font-medium leading-none sm:text-sm">
                <span className="sm:hidden">{item.shortLabel}</span>
                <span className="hidden sm:inline">{item.label}</span>
              </span>
              {isResearch ? (
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-semibold sm:px-2 sm:text-[10px] ${
                    isActive
                      ? 'bg-accent/10 text-accent'
                      : 'bg-elevated-2 text-muted'
                  }`}
                >
                  <IconLock className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                  <span className="hidden sm:inline">Private</span>
                </span>
              ) : (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[9px] font-semibold sm:px-2 sm:text-[10px] ${
                    isActive
                      ? 'bg-accent/10 text-accent'
                      : 'bg-elevated-2 text-muted'
                  }`}
                >
                  {counts[item.value]}
                </span>
              )}
            </span>
            <span className="relative z-10 hidden text-[11px] leading-snug text-muted sm:block">
              {isResearch ? 'Confidential paper-based work' : item.description}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState<Filter>('all')

  const counts = useMemo(
    () => ({
      all: portfolioProjects.length,
      development: portfolioProjects.filter((project) => project.category === 'development')
        .length,
      research: portfolioProjects.filter((project) => project.category === 'research').length,
    }),
    [],
  )

  const filtered = portfolioProjects.filter(
    (project) => filter === 'all' || project.category === filter,
  )

  const activeFilter = filters.find((item) => item.value === filter)!

  return (
    <section
      id="portfolio"
      className="relative overflow-hidden border-t border-border bg-elevated"
      aria-labelledby="portfolio-heading"
    >
      <div className="absolute inset-0 grid-pattern opacity-25" aria-hidden="true" />
      <div
        className="hero-gradient pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
      />

      <div className="container-narrow relative isolate section-padding">
        <SectionHeader
          id="portfolio-heading"
          label="Portfolio"
          title="Our work"
          description="Selected software projects across mobile apps, web platforms, and research-backed builds."
        />

        <div className="section-content space-y-5 sm:space-y-8">
          <PortfolioFilters filter={filter} onChange={setFilter} counts={counts} />

          <motion.div
            key={filter}
            {...panelMotion}
            className="rounded-2xl border border-border/80 bg-white/80 p-3 shadow-sm backdrop-blur-sm sm:rounded-3xl sm:bg-white/70 sm:p-5"
          >
            <div className="mb-4 hidden border-b border-border/80 pb-4 sm:mb-5 sm:flex sm:items-center sm:justify-between sm:pb-5">
              <div>
                <p className="type-eyebrow text-accent">{activeFilter.label}</p>
                <p className="mt-1 text-sm text-muted">
                  {filter === 'research' && counts.research === 0
                    ? 'Confidential editing and academic support work'
                    : activeFilter.description}
                </p>
              </div>
              <p className="text-sm font-medium text-foreground">
                {filter === 'research' && filtered.length === 0
                  ? 'Research portfolio is locked for privacy'
                  : (
                    <>
                      Showing{' '}
                      <span className="text-accent">{filtered.length}</span> of{' '}
                      {portfolioProjects.length} projects
                    </>
                  )}
              </p>
            </div>

            <p className="mb-4 text-xs font-medium text-muted sm:hidden">
              {filter === 'research' && filtered.length === 0
                ? 'Research portfolio is locked for privacy'
                : (
                  <>
                    Showing{' '}
                    <span className="text-accent">{filtered.length}</span> of{' '}
                    {portfolioProjects.length} projects
                  </>
                )}
            </p>

            <AnimatePresence mode="popLayout">
              {filtered.length > 0 ? (
                <motion.div
                  layout
                  className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6"
                >
                  {filtered.map((project, index) => (
                    <ProjectCard key={project.id} project={project} index={index} />
                  ))}
                </motion.div>
              ) : filter === 'research' ? (
                <ResearchSupportPanel />
              ) : (
                <motion.div
                  {...panelMotion}
                  className="rounded-2xl border border-dashed border-border bg-elevated/50 px-6 py-10 text-center"
                >
                  <p className="text-sm font-semibold text-foreground">
                    No projects in this category yet
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
            {[
              {
                title: 'Clear deliverables',
                description: 'Every project starts with agreed scope and outcomes.',
              },
              {
                title: 'Two specialties',
                description: 'Development builds and research support in one studio.',
              },
              {
                title: 'Direct collaboration',
                description: 'You work with the people doing the work.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                className="rounded-2xl border border-border bg-white/80 p-4 shadow-sm sm:p-5"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
              >
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    <IconCheck className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{item.title}</p>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="relative overflow-hidden rounded-2xl border border-accent/15 bg-gradient-to-br from-accent-muted/55 via-white to-elevated px-5 py-7 sm:rounded-3xl sm:px-10 sm:py-10"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pointer-events-none absolute -top-16 right-0 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
            <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="type-eyebrow text-accent">Start a project</p>
                <p className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  Have something similar in mind?
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Tell us whether you need a build, research support, or both. We will
                  reply with a clear next step.
                </p>
              </div>

              <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                <a
                  href="#contact"
                  className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-inverse-foreground shadow-sm transition-all hover:bg-accent-light"
                >
                  Get in touch
                  <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-accent/30 hover:text-accent"
                >
                  View services
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
