import { useMemo, useState, type ComponentType } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { faqs } from '../data/content'
import {
  IconArrowRight,
  IconCheck,
  IconDocument,
  IconLock,
  IconMessage,
  serviceIcons,
} from './Icons'
import SectionHeader from './SectionHeader'

const highlights: Record<string, { title: string; items: string[] }> = {
  Services: {
    title: 'What we help with',
    items: [
      'Research consultation and editing',
      'Websites and web applications',
      'Mobile apps and UI/UX design',
      'Custom systems and integrations',
    ],
  },
  Policy: {
    title: 'What we do not do',
    items: [
      'Write papers for submission as original work',
      'Complete assignments on behalf of clients',
      'Bypass academic integrity requirements',
    ],
  },
  Clients: {
    title: 'Who we work with',
    items: [
      'Students and researchers',
      'Small businesses and startups',
      'Professionals and organizations',
      'Academic and project teams',
    ],
  },
  Process: {
    title: 'The five steps',
    items: ['Discover', 'Plan', 'Create', 'Review', 'Deliver'],
  },
  Technology: {
    title: 'Tools we use',
    items: [
      'React, Next.js, and TypeScript',
      'React Native and Expo',
      'Tailwind CSS, Firebase, and Supabase',
      'WordPress and Figma',
    ],
  },
  'Getting Started': {
    title: 'What to include in your message',
    items: [
      'Project type and short description',
      'Preferred timeline',
      'Budget range, if you have one',
      'Reference materials or goals',
    ],
  },
}

const categoryMeta: Record<
  string,
  { icon: ComponentType<{ className?: string }>; label: string }
> = {
  Services: { icon: serviceIcons.research, label: 'Services' },
  Policy: { icon: IconLock, label: 'Policy' },
  Clients: { icon: IconMessage, label: 'Clients' },
  Process: { icon: serviceIcons.custom, label: 'Process' },
  Technology: { icon: serviceIcons.web, label: 'Technology' },
  'Getting Started': { icon: IconDocument, label: 'Getting started' },
}

const panelMotion = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: 0.28, ease: [0.22, 1, 0.36, 1] as const },
}


export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0)

  const active = faqs[activeIndex]
  const highlight = highlights[active.category]
  const meta = categoryMeta[active.category]
  const ActiveIcon = meta.icon

  const progress = useMemo(
    () => ((activeIndex + 1) / faqs.length) * 100,
    [activeIndex],
  )

  const goPrev = () => setActiveIndex((index) => Math.max(0, index - 1))
  const goNext = () => setActiveIndex((index) => Math.min(faqs.length - 1, index + 1))

  return (
    <section
      id="faq"
      className="section-alt relative overflow-hidden"
      aria-labelledby="faq-heading"
    >
      <div className="absolute inset-0 grid-pattern opacity-30" aria-hidden="true" />
      <div
        className="hero-gradient pointer-events-none absolute inset-0 opacity-35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 top-16 h-96 w-96 rounded-full bg-glow blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-narrow relative section-padding">
        <SectionHeader
          id="faq-heading"
          label="FAQ"
          title="Common questions"
          description="Clear answers about how dNd works, what we offer, and how to get started."
        />

        <div className="section-content overflow-hidden rounded-3xl border border-border/80 bg-white/75 shadow-xl shadow-accent/5 backdrop-blur-sm">
          <div className="grid md:grid-cols-5 md:items-stretch">
            <aside
              className="border-b border-border md:col-span-2 md:border-r md:border-b-0"
              role="tablist"
              aria-label="Questions"
            >
              <div className="relative overflow-hidden border-b border-accent/15 bg-gradient-to-br from-accent via-accent to-accent-light px-6 py-7 sm:px-7">
                <div
                  className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/10 blur-2xl"
                  aria-hidden="true"
                />
                <p className="relative text-xs font-semibold tracking-[0.16em] text-white/70 uppercase">
                  Question navigator
                </p>
                <h3 className="relative mt-2 text-lg font-semibold tracking-tight text-white sm:text-xl">
                  Pick a topic to explore
                </h3>
                <div className="relative mt-5 h-1.5 overflow-hidden rounded-full bg-white/20">
                  <motion.div
                    className="h-full rounded-full bg-white"
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>

              <ul className="max-h-64 divide-y divide-border overflow-y-auto md:max-h-none">
                {faqs.map((faq, index) => {
                  const isActive = activeIndex === index
                  const ItemIcon = categoryMeta[faq.category]?.icon ?? serviceIcons.custom

                  return (
                    <li key={faq.question}>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setActiveIndex(index)}
                        className={`group relative flex w-full items-start gap-4 px-5 py-4 text-left transition-all sm:px-6 sm:py-5 ${
                          isActive
                            ? 'bg-accent-muted/55'
                            : 'hover:bg-elevated/80'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="faq-active-bar"
                            className="absolute inset-y-3 left-0 w-1 rounded-r-full bg-accent"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            aria-hidden="true"
                          />
                        )}

                        <span
                          className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-all ${
                            isActive
                              ? 'border-accent/25 bg-accent text-inverse-foreground shadow-md shadow-accent/20'
                              : 'border-border bg-elevated text-accent group-hover:border-accent/20'
                          }`}
                        >
                          <ItemIcon className="h-4 w-4" />
                        </span>

                        <span className="min-w-0 flex-1">
                          <span
                            className={`text-[11px] font-semibold tracking-[0.12em] uppercase ${
                              isActive ? 'text-accent' : 'text-muted'
                            }`}
                          >
                            {faq.category}
                          </span>
                          <span
                            className={`mt-1.5 block text-sm leading-snug sm:text-[15px] sm:leading-relaxed ${
                              isActive
                                ? 'font-semibold text-foreground'
                                : 'font-medium text-foreground/75'
                            }`}
                          >
                            {faq.question}
                          </span>
                        </span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            </aside>

            <div className="md:col-span-3">
              <article
                className="flex h-full min-h-0 flex-col md:min-h-[24rem]"
                role="tabpanel"
                aria-live="polite"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active.question}
                    {...panelMotion}
                    className="flex h-full flex-1 flex-col"
                  >
                    <div className="border-b border-border bg-gradient-to-br from-elevated via-white to-accent-muted/20 px-6 py-8 sm:px-9 sm:py-10">
                      <span className="inline-flex items-center gap-2 rounded-full border border-accent/20 bg-white px-3.5 py-1.5 text-xs font-semibold tracking-wide text-accent uppercase shadow-sm">
                        <ActiveIcon className="h-3.5 w-3.5" />
                        {meta.label}
                      </span>

                      <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight text-foreground sm:text-2xl md:text-3xl md:leading-tight">
                        {active.question}
                      </h3>
                    </div>

                    <div className="flex flex-1 flex-col gap-7 px-6 py-8 sm:px-9 sm:py-10">
                      <p className="text-base leading-relaxed text-muted sm:text-lg sm:leading-8">
                        {active.answer}
                      </p>

                      {highlight && (
                        <div className="rounded-2xl border border-border bg-elevated/70 p-5 sm:p-6">
                          <div className="flex items-center gap-2">
                            <span className="h-px flex-1 bg-border" aria-hidden="true" />
                            <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                              {highlight.title}
                            </p>
                            <span className="h-px flex-1 bg-border" aria-hidden="true" />
                          </div>

                          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                            {highlight.items.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-3 rounded-xl border border-border/80 bg-white px-4 py-3.5 text-sm leading-relaxed text-foreground/90 shadow-sm"
                              >
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-muted text-accent">
                                  <IconCheck className="h-3 w-3" />
                                </span>
                                {item}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {active.category === 'Policy' && (
                        <div className="rounded-2xl border border-accent/25 bg-gradient-to-r from-accent-muted/70 to-accent-muted/30 px-5 py-5 sm:px-6">
                          <div className="flex items-start gap-3">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent text-inverse-foreground shadow-md shadow-accent/20">
                              <IconLock className="h-4 w-4" />
                            </span>
                            <div>
                              <p className="font-semibold text-foreground">Our commitment</p>
                              <p className="mt-1 text-sm leading-relaxed text-muted sm:text-base">
                                Editing and technical help only. We support your work — we never
                                ghostwrite or complete assignments for submission.
                              </p>
                            </div>
                          </div>
                        </div>
                      )}

                      <div className="mt-auto flex flex-col gap-4 border-t border-border pt-6 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
                        <div className="flex w-full items-center gap-2 sm:w-auto">
                          <button
                            type="button"
                            onClick={goPrev}
                            disabled={activeIndex === 0}
                            className="inline-flex flex-1 items-center justify-center rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:border-accent/30 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
                          >
                            Previous
                          </button>
                          <button
                            type="button"
                            onClick={goNext}
                            disabled={activeIndex === faqs.length - 1}
                            className="inline-flex flex-1 items-center justify-center rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-medium text-foreground transition-all hover:border-accent/30 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
                          >
                            Next
                          </button>
                        </div>

                        <a
                          href="#contact"
                          className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-inverse-foreground shadow-md shadow-accent/20 transition-all hover:bg-accent-light hover:shadow-lg sm:w-auto"
                        >
                          Start a project
                          <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                        </a>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </article>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="section-content relative overflow-hidden rounded-3xl border border-accent/15 bg-gradient-to-br from-accent via-accent to-accent-light p-[1px] shadow-xl shadow-accent/15"
        >
          <div className="relative overflow-hidden rounded-[calc(1.5rem-1px)] bg-white">
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/10 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-center justify-between gap-6 px-6 py-8 sm:flex-row sm:px-10 sm:py-9">
              <div className="text-center sm:text-left">
                <p className="text-xs font-semibold tracking-[0.14em] text-accent uppercase">
                  Need more detail?
                </p>
                <p className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  Still have questions?
                </p>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                  Send us a message and we will get back to you with clear next steps for your
                  project.
                </p>
              </div>
              <a
                href="#contact"
                className="group inline-flex shrink-0 items-center gap-2 rounded-xl bg-accent px-7 py-3.5 text-sm font-medium text-inverse-foreground shadow-lg shadow-accent/25 transition-all hover:bg-accent-light"
              >
                Send an inquiry
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
