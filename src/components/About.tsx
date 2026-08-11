import { IconCheck, IconArrowRight, IconMessage, IconLayers, serviceIcons } from './Icons'
import SectionHeader, { SectionSubheader } from './SectionHeader'
import { brand } from '../data/brand'

const whoWeHelp = [
  'Students working on theses, papers, and capstone projects',
  'Researchers who need editing, methodology, or formatting support',
  'Organizations building websites, apps, or custom software',
]

const values = [
  {
    title: 'Honest scope',
    description:
      'Clear deliverables and timelines before work begins, so there are no surprises.',
    icon: IconLayers,
  },
  {
    title: 'Direct communication',
    description:
      'You speak with the people doing the work, not a middle layer.',
    icon: IconMessage,
  },
  {
    title: 'Work you can stand behind',
    description:
      'Research and development output built with care, clarity, and integrity.',
    icon: IconCheck,
  },
]

const trustPoints = [
  'Editing support, not ghostwriting',
  'Custom builds, not templates',
]

const ResearchIcon = serviceIcons.research
const WebIcon = serviceIcons.web

function MissionVisionCard({
  label,
  headline,
  description,
  variant,
  icon: Icon,
  delayClass,
}: {
  label: string
  headline: string
  description: string
  variant: 'mission' | 'vision'
  icon: typeof IconLayers
  delayClass: string
}) {
  const isMission = variant === 'mission'

  return (
    <article
      className={`reveal ${delayClass} group relative overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/8`}
    >
      <div
        className={`relative overflow-hidden px-6 py-7 sm:px-8 sm:py-8 ${
          isMission
            ? 'bg-gradient-to-br from-accent-muted/70 via-white to-white'
            : 'bg-gradient-to-br from-[#143d2f] via-accent to-[#1a6b4f] text-white'
        }`}
      >
        <div
          className={`pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full blur-3xl ${
            isMission ? 'bg-accent/10' : 'bg-white/10'
          }`}
          aria-hidden="true"
        />

        <div className="relative">
          <span
            className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl border shadow-sm ${
              isMission
                ? 'border-accent/20 bg-accent/10 text-accent'
                : 'border-white/20 bg-white/10 text-white'
            }`}
          >
            <Icon className="h-5 w-5" />
          </span>

          <p
            className={`type-eyebrow mt-5 ${isMission ? 'text-accent' : 'text-emerald-100/90'}`}
          >
            {label}
          </p>

          <h3
            className={`mt-3 text-2xl font-semibold leading-tight tracking-tight sm:text-[1.65rem] ${
              isMission ? 'text-foreground' : 'text-white'
            }`}
          >
            {headline}
          </h3>
        </div>
      </div>

      <div className="relative border-t border-border/80 bg-gradient-to-b from-white to-elevated/40 px-6 py-6 sm:px-8 sm:py-7">
        <div
          className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent"
          aria-hidden="true"
        />
        <p className="text-sm leading-relaxed text-muted sm:text-base">{description}</p>
      </div>
    </article>
  )
}

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden border-t border-border bg-elevated"
      aria-labelledby="about-heading"
    >
      <div className="absolute inset-0 grid-pattern opacity-25" aria-hidden="true" />
      <div
        className="hero-gradient pointer-events-none absolute inset-0 opacity-35"
        aria-hidden="true"
      />

      <div className="container-narrow relative section-padding">
        <SectionHeader
          id="about-heading"
          label="About"
          title="Who we are"
          description={`${brand.fullName} (${brand.name}) is a small studio for research support and software development.`}
        />

        <div className="section-content grid gap-5 lg:grid-cols-2 lg:gap-6">
          <MissionVisionCard
            label={brand.mission.label}
            headline={brand.mission.headline}
            description={brand.mission.description}
            variant="mission"
            icon={IconLayers}
            delayClass="reveal-delay-1"
          />
          <MissionVisionCard
            label={brand.vision.label}
            headline={brand.vision.headline}
            description={brand.vision.description}
            variant="vision"
            icon={IconMessage}
            delayClass="reveal-delay-2"
          />
        </div>

        <div className="section-content grid gap-5 lg:grid-cols-12 lg:gap-6">
          <div className="reveal relative overflow-hidden rounded-2xl border border-border bg-surface p-7 shadow-sm sm:p-9 lg:col-span-7">
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-accent via-accent-light to-accent/20"
              aria-hidden="true"
            />

            <p className="type-eyebrow text-accent">Our story</p>
            <h3 className="mt-3 text-2xl font-semibold leading-tight tracking-tight text-foreground sm:text-3xl">
              From draft to{' '}
              <span className="bg-gradient-to-r from-accent to-accent-light bg-clip-text text-transparent">
                finished work
              </span>
            </h3>

            <p className="mt-5 text-base leading-relaxed text-muted">
              We started {brand.name} to help people move from rough ideas and
              early drafts to polished work they can actually use, whether that
              is a research paper or a software product.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Our approach is simple: understand your goal, agree on scope, and
              deliver with consistent updates along the way.
            </p>

            <div className="mt-8">
              <p className="type-label">Who we help</p>
              <ul className="mt-3 space-y-3">
                {whoWeHelp.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-foreground/90 sm:text-base"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent">
                      <IconCheck className="h-3 w-3" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {trustPoints.map((point) => (
                <span
                  key={point}
                  className="inline-flex items-center gap-2 rounded-full border border-accent/15 bg-accent-muted/40 px-3.5 py-1.5 text-xs font-medium text-foreground sm:text-sm"
                >
                  <IconCheck className="h-3 w-3 text-accent" />
                  {point}
                </span>
              ))}
            </div>
          </div>

          <div className="reveal reveal-delay-1 flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm lg:col-span-5">
            <div className="bg-gradient-to-br from-accent via-accent to-accent-light px-7 py-8 text-inverse-foreground sm:px-9 sm:py-10">
              <p className="text-4xl font-bold tracking-tight sm:text-5xl">
                {brand.name}
              </p>
              <p className="mt-2 text-sm font-semibold tracking-[0.18em] text-inverse-foreground/80 uppercase">
                {brand.fullName}
              </p>
              <p className="mt-5 text-sm leading-relaxed text-inverse-foreground/85 sm:text-base">
                {brand.tagline}
              </p>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div>
                <p className="type-label">Two divisions, one team</p>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-xl border border-accent/15 bg-accent-muted/35 px-4 py-3.5">
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-accent/15 bg-accent text-inverse-foreground">
                        <ResearchIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          Research Support
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          Editing, methodology, and academic documentation
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="rounded-xl border border-border bg-elevated px-4 py-3.5">
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent">
                        <WebIcon className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-foreground">
                          Development
                        </p>
                        <p className="mt-1 text-xs leading-relaxed text-muted">
                          Web, mobile, UI/UX, and custom systems
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#team"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-inverse-foreground shadow-sm shadow-accent/15 transition-all hover:bg-accent-light"
                >
                  Meet the team
                </a>
                <a
                  href="#contact"
                  className="group inline-flex flex-1 items-center justify-center gap-2 rounded-lg border border-border bg-elevated px-5 py-2.5 text-sm font-medium text-foreground shadow-sm transition-all hover:border-accent/30 hover:bg-accent-muted/40 hover:text-accent"
                >
                  Get in touch
                  <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="section-content overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
          <div className="border-b border-border px-6 py-6 sm:px-10 sm:py-7">
            <SectionSubheader
              label="What you can expect"
              title="How we work with every client"
            />
          </div>

          <div className="grid gap-px bg-border sm:grid-cols-3">
            {values.map((value, index) => {
              const Icon = value.icon
              return (
                <div
                  key={value.title}
                  className={`reveal reveal-delay-${(index % 3) + 1} group bg-elevated p-6 transition-colors hover:bg-accent-muted/15 sm:p-8`}
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-accent shadow-sm transition-all group-hover:border-accent/25 group-hover:bg-accent group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h4 className="mt-5 text-base font-semibold text-foreground">
                    {value.title}
                  </h4>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {value.description}
                  </p>
                </div>
              )
            })}
          </div>

          <div className="flex flex-col gap-4 border-t border-border bg-accent-muted/20 px-6 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-7">
            <p className="text-sm text-muted">
              Ready to see what we can build together?
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#services"
                className="group inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-light"
              >
                Explore services
                <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#process"
                className="group inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-accent-light"
              >
                See our process
                <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
