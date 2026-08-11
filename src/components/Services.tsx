import { useState, type ComponentType, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { services } from '../data/content'
import { serviceIcons, IconArrowRight, IconCheck, IconLayers, IconMessage } from './Icons'
import SectionHeader from './SectionHeader'

type Division = 'research' | 'digital'

const researchService = services.find((service) => service.id === 'research')!
const digitalServices = services.filter((service) => service.id !== 'research')

const divisionOptions: {
  id: Division
  label: string
  summary: string
}[] = [
  {
    id: 'research',
    label: 'Research Support',
    summary: 'Papers, editing, and academic guidance',
  },
  {
    id: 'digital',
    label: 'Development',
    summary: 'Websites, apps, design, and custom systems',
  },
]

const panelMotion = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.32, ease: [0.22, 1, 0.36, 1] as const },
}

function ServiceCta({
  href,
  label,
  variant = 'secondary',
  className = '',
}: {
  href: string
  label: string
  variant?: 'primary' | 'secondary'
  className?: string
}) {
  const styles =
    variant === 'primary'
      ? 'bg-accent text-inverse-foreground shadow-sm hover:bg-accent-light hover:shadow-md'
      : 'border border-border bg-elevated text-foreground hover:border-accent/30 hover:text-accent'

  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-all ${styles} ${className}`}
    >
      {label}
      <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
    </a>
  )
}

function ServiceCard({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-border bg-surface shadow-sm ${className}`}
    >
      <div
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent"
        aria-hidden="true"
      />
      {children}
    </div>
  )
}

function DivisionTabs({
  active,
  onChange,
}: {
  active: Division
  onChange: (id: Division) => void
}) {
  const ResearchIcon = serviceIcons.research
  const WebIcon = serviceIcons.web

  return (
    <div
      className="relative mx-auto flex w-full max-w-xl rounded-2xl border border-border bg-elevated p-1.5 shadow-sm"
      role="tablist"
      aria-label="Service categories"
    >
      {divisionOptions.map((option) => {
        const isActive = active === option.id
        const Icon = option.id === 'research' ? ResearchIcon : WebIcon

        return (
          <button
            key={option.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            aria-controls={`services-panel-${option.id}`}
            id={`services-tab-${option.id}`}
            onClick={() => onChange(option.id)}
            className={`relative flex flex-1 items-center justify-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium transition-colors sm:px-5 sm:py-3.5 ${
              isActive
                ? 'text-foreground'
                : 'text-muted hover:text-foreground/80'
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="services-tab-pill"
                className="absolute inset-0 rounded-xl border border-accent/20 bg-surface shadow-sm"
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                aria-hidden="true"
              />
            )}
            <Icon
              className={`relative z-10 h-4 w-4 shrink-0 ${
                isActive ? 'text-accent' : 'text-accent/60'
              }`}
            />
            <span className="relative z-10 hidden sm:inline">{option.label}</span>
            <span className="relative z-10 sm:hidden">
              {option.id === 'research' ? 'Research' : 'Development'}
            </span>
          </button>
        )
      })}
    </div>
  )
}

const researchCategories = [
  {
    title: 'Writing & editing',
    icon: serviceIcons.research,
    items: [
      'All chapters edited and fixed',
      'Revision from introduction to conclusion',
    ],
  },
  {
    title: 'Methodology',
    icon: IconLayers,
    items: [
      'Methodology review for every chapter',
      'Research consultation',
    ],
  },
  {
    title: 'Formatting',
    icon: IconMessage,
    items: [
      'Formatting fixes across all chapters',
      'Citation and reference formatting',
    ],
  },
] as const

const researchAudience = [
  'Undergraduate and graduate students',
  'Researchers refining drafts and methodology',
  'Teams needing citation and formatting support',
] as const

const digitalServiceMeta = {
  web: {
    focus: 'Websites & web applications',
    bestFor: 'Businesses, portfolios, and online tools',
    highlights: [
      'Business websites',
      'Web applications',
      'WordPress sites',
      'Dashboard interfaces',
    ],
    alsoIncludes: ['API integration', 'Website maintenance'],
  },
  mobile: {
    focus: 'iOS & Android apps',
    bestFor: 'Products that need a mobile-first experience',
    highlights: [
      'iOS and Android apps',
      'React Native development',
      'App UI implementation',
      'Backend integration',
    ],
    alsoIncludes: ['Performance improvements', 'Ongoing support'],
  },
  uiux: {
    focus: 'Interface & experience design',
    bestFor: 'Teams preparing to design or redesign a product',
    highlights: [
      'User interface design',
      'User experience planning',
      'Wireframing and prototyping',
      'Design systems',
    ],
    alsoIncludes: ['Responsive layouts', 'Figma files and design handoff'],
  },
  custom: {
    focus: 'Custom systems & integrations',
    bestFor: 'Operations, workflows, and internal tooling',
    highlights: [
      'Custom web systems',
      'Database integration',
      'API development',
      'Operational dashboards',
    ],
    alsoIncludes: ['Workflow automation', 'Technical consulting'],
  },
} as const

function PanelHero({
  label,
  title,
  description,
  icon: Icon,
  action,
}: {
  label: string
  title: string
  description: string
  icon: ComponentType<{ className?: string }>
  action?: ReactNode
}) {
  return (
    <div className="relative overflow-hidden border-b border-border px-6 py-8 sm:px-10 sm:py-10">
      <div className="relative flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-accent/20 bg-accent-muted/60 text-accent shadow-sm">
            <Icon className="h-6 w-6" />
          </span>
          <div className="max-w-2xl">
            <p className="type-eyebrow text-accent">{label}</p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              {title}
            </h3>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {description}
            </p>
          </div>
        </div>
        {action}
      </div>
    </div>
  )
}

function ResearchPanel() {
  const ResearchIcon = serviceIcons.research

  return (
    <div>
      <PanelHero
        label="Research Support"
        title={researchService.title}
        description={researchService.description}
        icon={ResearchIcon}
      />

      <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
        {researchCategories.map((category, index) => {
          const Icon = category.icon
          return (
            <ServiceCard
              key={category.title}
              className="group transition-all hover:border-accent/30 hover:shadow-md"
            >
              <div className="p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent/20 bg-accent-muted/50 text-accent transition-all group-hover:bg-accent group-hover:text-inverse-foreground">
                    <Icon className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-semibold tabular-nums text-foreground/20">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <p className="mt-4 text-sm font-semibold text-foreground">
                  {category.title}
                </p>
                <ul className="mt-3 space-y-2">
                  {category.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-muted"
                    >
                      <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </ServiceCard>
          )
        })}
      </div>

      <div className="border-t border-border px-6 py-7 sm:px-10">
        <p className="type-label text-accent/80">Best for</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {researchAudience.map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground sm:text-sm"
            >
              <IconCheck className="h-3 w-3 text-accent" />
              {item}
            </span>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-lg text-sm leading-relaxed text-muted">
            <span className="font-medium text-foreground">
              Editing support, not ghostwriting.
            </span>{' '}
            We fix and strengthen every chapter of your work — we do not replace it.
          </p>
          <ServiceCta
            href={researchService.href}
            label={researchService.cta}
            variant="primary"
            className="shrink-0"
          />
        </div>
      </div>
    </div>
  )
}

function DigitalServiceCard({
  service,
  index,
}: {
  service: (typeof digitalServices)[number]
  index: number
}) {
  const Icon = serviceIcons[service.id]
  const meta = digitalServiceMeta[service.id]

  return (
    <ServiceCard className="group flex h-full flex-col transition-all hover:border-accent/30 hover:shadow-md">
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent-muted/50 text-accent transition-all group-hover:bg-accent group-hover:text-inverse-foreground">
            <Icon className="h-5 w-5" />
          </span>
          <span className="text-sm font-semibold tabular-nums text-foreground/20">
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <p className="type-eyebrow mt-4 text-accent">{meta.focus}</p>
        <h4 className="mt-1 text-lg font-semibold text-foreground">
          {service.title}
        </h4>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
          {service.description}
        </p>

        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {meta.highlights.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-sm text-muted"
            >
              <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-4 text-xs text-muted/80">
          Also: {meta.alsoIncludes.join(' · ')}
        </p>

        <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-accent/20 bg-accent-muted/40 px-3 py-1 text-xs font-medium text-accent">
          {meta.bestFor}
        </span>

        <div className="mt-5 border-t border-border pt-5">
          <ServiceCta
            href={service.href}
            label={service.cta}
            variant="primary"
            className="w-full"
          />
        </div>
      </div>
    </ServiceCard>
  )
}

function DigitalPanel() {
  const WebIcon = serviceIcons.web

  return (
    <div>
      <PanelHero
        label="Development"
        title="Build something clear, stable, and ready to use"
        description="From business websites to mobile apps and custom systems, we write, debug, and ship code that holds up in everyday use."
        icon={WebIcon}
        action={
          <a
            href="#portfolio"
            className="group inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-border bg-elevated px-5 py-2.5 text-sm font-medium text-foreground transition-all hover:border-accent/30 hover:text-accent"
          >
            View our work
            <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </a>
        }
      />

      <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8 lg:gap-5">
        {digitalServices.map((service, index) => (
          <DigitalServiceCard
            key={service.id}
            service={service}
            index={index}
          />
        ))}
      </div>

      <div className="border-t border-border px-6 py-7 sm:px-10">
        <p className="type-label text-accent/80">Our approach</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {[
            'Custom builds, not templates',
            'Clear scope before development',
            'Maintainable, production-ready code',
          ].map((item) => (
            <span
              key={item}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-foreground sm:text-sm"
            >
              <IconCheck className="h-3 w-3 text-accent" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const [activeDivision, setActiveDivision] = useState<Division>('research')

  return (
    <section
      id="services"
      className="relative border-t border-border bg-white"
      aria-labelledby="services-heading"
    >
      <div className="container-narrow section-padding">
        <SectionHeader
          id="services-heading"
          label="Services"
          title="What we offer"
          description="Start by choosing what you need. We handle research support and software development under one team."
        />

        <div className="section-content">
          <div className="mb-6 sm:mb-8">
            <DivisionTabs
              active={activeDivision}
              onChange={setActiveDivision}
            />
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-border bg-white">
            <AnimatePresence mode="wait" initial={false}>
              {activeDivision === 'research' ? (
                <motion.article
                  key="services-panel-research"
                  id="services-panel-research"
                  role="tabpanel"
                  aria-labelledby="services-tab-research"
                  {...panelMotion}
                >
                  <ResearchPanel />
                </motion.article>
              ) : (
                <motion.article
                  key="services-panel-digital"
                  id="services-panel-digital"
                  role="tabpanel"
                  aria-labelledby="services-tab-digital"
                  {...panelMotion}
                >
                  <DigitalPanel />
                </motion.article>
              )}
            </AnimatePresence>

            <div className="relative flex flex-col gap-4 border-t border-border px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-7">
              <div>
                <p className="text-sm font-semibold text-foreground">
                  Not sure which service fits?
                </p>
                <p className="mt-1 text-sm text-muted">
                  Describe your project and we will recommend the right starting
                  point.
                </p>
              </div>
              <ServiceCta
                href="#contact"
                label="Start a conversation"
                variant="primary"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
