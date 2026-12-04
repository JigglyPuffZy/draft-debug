import type { PointerEvent } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { services } from '../data/content'
import { serviceIcons, IconArrowRight, IconCheck } from './Icons'
import EditorialHeader from './EditorialHeader'
import ServiceIllustration from './ServicesIllustrations'

const ease = [0.22, 1, 0.36, 1] as const

type Service = (typeof services)[number]
type ServiceId = Service['id']

const meta: Record<
  ServiceId,
  { division: 'Research' | 'Development'; bestFor: string; span: string }
> = {
  research: {
    division: 'Research',
    bestFor: 'Students and researchers refining their work',
    span: 'sm:col-span-2 lg:col-span-7',
  },
  web: {
    division: 'Development',
    bestFor: 'Businesses, portfolios, and online tools',
    span: 'lg:col-span-5',
  },
  mobile: {
    division: 'Development',
    bestFor: 'Products that need a mobile-first experience',
    span: 'lg:col-span-4',
  },
  uiux: {
    division: 'Development',
    bestFor: 'Teams preparing to design or redesign a product',
    span: 'lg:col-span-4',
  },
  custom: {
    division: 'Development',
    bestFor: 'Operations, workflows, and internal tooling',
    span: 'lg:col-span-4',
  },
}

const approach = [
  'Editing support, not ghostwriting',
  'Custom builds, not templates',
  'Clear scope before development',
  'Maintainable, production-ready code',
]

/** Track the pointer inside an element as CSS vars (no re-renders). */
function trackPointer(e: PointerEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`)
}

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const reduced = useReducedMotion()
  const Icon = serviceIcons[service.id]
  const m = meta[service.id]
  const featured = index === 0

  return (
    <motion.article
      onPointerMove={trackPointer}
      aria-labelledby={`service-title-${service.id}`}
      className={`group relative flex flex-col overflow-hidden rounded-[1.5rem] border transition-[transform,box-shadow,border-color] duration-500 hover:-translate-y-1 ${
        featured
          ? 'border-inverse bg-inverse text-inverse-foreground shadow-[0_30px_70px_-40px_rgba(20,20,20,0.7)]'
          : 'border-border bg-elevated text-foreground shadow-[0_12px_32px_-24px_rgba(20,20,20,0.25)] hover:border-accent/30 hover:shadow-[0_28px_60px_-34px_rgba(30,92,69,0.4)]'
      } ${m.span}`}
      initial={reduced ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.75, ease, delay: (index % 3) * 0.08 }}
    >
      {/* soft cursor spotlight */}
      <div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: featured
            ? 'radial-gradient(380px circle at var(--mx,50%) var(--my,50%), rgba(42,122,92,0.18), transparent 60%)'
            : 'radial-gradient(380px circle at var(--mx,50%) var(--my,50%), rgba(30,92,69,0.06), transparent 60%)',
        }}
        aria-hidden="true"
      />

      {/* preview */}
      <div className={`relative ${featured ? 'p-3 pb-0' : 'p-2.5 pb-0'}`}>
        <div className="overflow-hidden rounded-[1.1rem] bg-inverse">
          <div className="transition-transform duration-700 ease-out group-hover:scale-[1.03]">
            <ServiceIllustration id={service.id} />
          </div>
        </div>
      </div>

      {/* copy */}
      <div className={`relative flex flex-1 flex-col ${featured ? 'p-6 sm:p-8' : 'p-6'}`}>
        <div className="flex items-center gap-3">
          <span
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-transform duration-500 group-hover:-rotate-6 ${
              featured ? 'bg-accent-light text-inverse' : 'bg-accent-muted text-accent'
            }`}
          >
            <Icon className="h-5 w-5" />
          </span>
          <span
            className={`text-[10px] font-semibold tracking-[0.14em] uppercase ${
              featured ? 'text-accent-light' : 'text-accent'
            }`}
          >
            {m.division}
          </span>
          <span
            className={`ml-auto font-mono text-xs ${
              featured ? 'text-inverse-foreground/40' : 'text-muted/70'
            }`}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <h3
          id={`service-title-${service.id}`}
          className={`mt-5 font-semibold tracking-[-0.03em] ${
            featured ? 'text-[clamp(1.6rem,2.6vw,2.25rem)] leading-[1.05]' : 'text-xl leading-tight'
          }`}
        >
          {service.title}
        </h3>
        <p
          className={`mt-2.5 text-sm leading-relaxed ${
            featured ? 'max-w-lg text-inverse-foreground/65 sm:text-base' : 'text-muted'
          }`}
        >
          {service.description}
        </p>

        <ul className={`mt-5 grid gap-x-4 gap-y-2 ${featured ? 'sm:grid-cols-2' : ''}`}>
          {service.items.slice(0, featured ? 6 : 3).map((item) => (
            <li
              key={item}
              className={`flex items-start gap-2 text-[13px] leading-snug ${
                featured ? 'text-inverse-foreground/80' : 'text-foreground/75'
              }`}
            >
              <IconCheck
                className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                  featured ? 'text-accent-light' : 'text-accent'
                }`}
              />
              {item}
            </li>
          ))}
        </ul>

        <div className="flex-1" aria-hidden="true" />
        <div
          className={`mt-6 flex flex-wrap items-center justify-between gap-3 border-t pt-5 ${
            featured ? 'border-inverse-foreground/10' : 'border-border'
          }`}
        >
          <p className={`text-xs ${featured ? 'text-inverse-foreground/50' : 'text-muted'}`}>
            <span
              className={`font-semibold ${
                featured ? 'text-inverse-foreground/75' : 'text-foreground/75'
              }`}
            >
              Best for:
            </span>{' '}
            {m.bestFor}
          </p>
          <a
            href={service.href}
            className={`group/cta inline-flex items-center gap-1.5 text-sm font-semibold focus-visible:rounded focus-visible:ring-2 focus-visible:outline-none ${
              featured
                ? 'text-accent-light hover:text-inverse-foreground focus-visible:ring-accent-light/60'
                : 'text-accent hover:text-accent-light focus-visible:ring-accent/40'
            }`}
          >
            {service.cta}
            <IconArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function Services() {
  const reduced = useReducedMotion()

  return (
    <section
      id="services"
      className="relative border-t border-border bg-surface"
      aria-labelledby="services-heading"
    >
      <div
        className="absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_60%_30%_at_90%_5%,black,transparent)]"
        aria-hidden="true"
      />

      <div className="container-narrow relative section-padding">
        <EditorialHeader
          index="02"
          label="Services"
          id="services-heading"
          title="Everything from the"
          highlight="first draft to deploy."
          description="Research support and software development under one team — pick where you are, and we'll take it from there."
          aside={
            <span className="type-label hidden text-[11px] sm:inline">
              {services.length} services · 2 divisions
            </span>
          }
        />

        <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-5">
          {services.map((service, i) => (
            <ServiceCard key={service.id} service={service} index={i} />
          ))}
        </div>

        {/* footer strip */}
        <motion.div
          className="relative mt-5 flex flex-col gap-5 overflow-hidden rounded-[1.5rem] border border-border/80 bg-elevated p-6 shadow-[0_12px_32px_-24px_rgba(20,20,20,0.25)] sm:p-8 lg:flex-row lg:items-center lg:justify-between"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
        >
          <div className="min-w-0">
            <p className="text-xl font-semibold tracking-tight text-foreground">
              Not sure which service fits?
            </p>
            <p className="mt-1 text-sm text-muted">
              Describe your project and we will recommend the right starting point.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {approach.map((item) => (
                <span
                  key={item}
                  className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground/80"
                >
                  <IconCheck className="h-3 w-3 text-accent" />
                  {item}
                </span>
              ))}
            </div>
          </div>
          <a
            href="#contact"
            className="group/cta inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-inverse-foreground shadow-lg shadow-accent/25 transition-colors hover:bg-accent-light focus-visible:ring-2 focus-visible:ring-accent/40 focus-visible:outline-none"
          >
            Start a conversation
            <IconArrowRight className="h-4 w-4 transition-transform group-hover/cta:translate-x-1" />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
