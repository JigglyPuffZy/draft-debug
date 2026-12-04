import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type ComponentType,
} from 'react'
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'framer-motion'
import { faqs } from '../data/content'
import EditorialHeader from './EditorialHeader'
import {
  IconArrowRight,
  IconCheck,
  IconDocument,
  IconLock,
  IconMessage,
  IconPlus,
  serviceIcons,
} from './Icons'

const ease = [0.22, 1, 0.36, 1] as const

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

const categoryIcons: Record<string, ComponentType<{ className?: string }>> = {
  Services: serviceIcons.research,
  Policy: IconLock,
  Clients: IconMessage,
  Process: serviceIcons.custom,
  Technology: serviceIcons.web,
  'Getting Started': IconDocument,
}

const ALL = 'All'
const categories = [ALL, ...Array.from(new Set(faqs.map((faq) => faq.category)))]

function FaqItem({
  faq,
  number,
  open,
  onToggle,
  baseId,
}: {
  faq: (typeof faqs)[number]
  number: number
  open: boolean
  onToggle: () => void
  baseId: string
}) {
  const reduced = useReducedMotion()
  const Icon = categoryIcons[faq.category] ?? serviceIcons.custom
  const highlight = highlights[faq.category]
  const buttonId = `${baseId}-q-${number}`
  const panelId = `${baseId}-a-${number}`

  return (
    <motion.li
      layout={reduced ? false : 'position'}
      initial={reduced ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? undefined : { opacity: 0, y: -10, transition: { duration: 0.2 } }}
      transition={{ duration: 0.45, ease }}
      className={`group relative isolate overflow-hidden rounded-[1.25rem] transition-[background-color,box-shadow,border-color] duration-500 ${
        open
          ? 'border border-transparent bg-inverse text-inverse-foreground shadow-[0_30px_60px_-30px_rgba(20,20,20,0.6)]'
          : 'border border-border/80 bg-elevated/80 backdrop-blur hover:border-accent/25 hover:bg-elevated hover:shadow-[0_16px_36px_-26px_rgba(30,92,69,0.5)]'
      }`}
    >
      {/* open state glow */}
      <span
        className={`pointer-events-none absolute -top-24 -right-24 -z-10 h-64 w-64 rounded-full bg-accent/45 blur-3xl transition-opacity duration-700 ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        aria-hidden="true"
      />

      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className="grid w-full grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 focus-visible:ring-inset sm:gap-6 sm:px-7 sm:py-6"
        >
          <span
            className={`w-9 text-2xl leading-none font-semibold tracking-[-0.04em] tabular-nums transition-colors duration-500 sm:w-11 sm:text-[2rem] ${
              open ? 'text-accent-light' : 'text-foreground/15 group-hover:text-accent/60'
            }`}
            aria-hidden="true"
          >
            {String(number).padStart(2, '0')}
          </span>

          <span
            className={`block text-[17px] leading-snug font-semibold tracking-[-0.015em] transition-colors duration-300 sm:text-[1.3rem] ${
              open ? 'text-inverse-foreground' : 'text-foreground'
            }`}
          >
            {faq.question}
          </span>

          <motion.span
            className={`flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-300 ${
              open
                ? 'border-accent-light bg-accent-light text-inverse'
                : 'border-border bg-surface text-foreground/70 group-hover:border-accent/40 group-hover:bg-accent group-hover:text-inverse-foreground'
            }`}
            animate={{ rotate: open ? 45 : 0 }}
            transition={reduced ? { duration: 0 } : { type: 'spring', stiffness: 320, damping: 20 }}
            aria-hidden="true"
          >
            <IconPlus className="h-4 w-4" />
          </motion.span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            initial={reduced ? false : { height: 0, opacity: 0, filter: 'blur(8px)' }}
            animate={{ height: 'auto', opacity: 1, filter: 'blur(0px)' }}
            exit={reduced ? undefined : { height: 0, opacity: 0, filter: 'blur(8px)' }}
            transition={{ duration: 0.5, ease }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-6 sm:pr-7 sm:pb-8 sm:pl-[6.25rem]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.06] px-2.5 py-1 text-[10.5px] font-semibold tracking-[0.14em] text-accent-light uppercase">
                <Icon className="h-3.5 w-3.5" />
                {faq.category}
              </span>

              <motion.p
                className="mt-4 max-w-2xl text-base leading-relaxed text-inverse-foreground/80 sm:text-[17px] sm:leading-8"
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease, delay: 0.1 }}
              >
                {faq.answer}
              </motion.p>

              {highlight && (
                <div className="mt-6">
                  <p className="text-[10.5px] font-semibold tracking-[0.14em] text-inverse-foreground/45 uppercase">
                    {highlight.title}
                  </p>
                  <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                    {highlight.items.map((item, i) => (
                      <motion.li
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.05] px-3.5 py-2.5 text-sm text-inverse-foreground/90"
                        initial={reduced ? false : { opacity: 0, x: -8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.35, ease, delay: 0.18 + i * 0.05 }}
                      >
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-light/20">
                          <IconCheck className="h-3 w-3 text-accent-light" />
                        </span>
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>
              )}

              {faq.category === 'Policy' && (
                <div className="mt-5 flex items-start gap-3 rounded-xl border border-accent-light/30 bg-accent/25 px-4 py-3.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-light text-inverse">
                    <IconLock className="h-4 w-4" />
                  </span>
                  <p className="text-sm leading-relaxed text-inverse-foreground/85">
                    <span className="font-semibold text-inverse-foreground">Our commitment: </span>
                    editing and technical help only. We support your work — we never
                    ghostwrite or complete assignments for submission.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.li>
  )
}

export default function FAQ() {
  const reduced = useReducedMotion()
  const baseId = useId()
  const [category, setCategory] = useState<string>(ALL)
  const [query, setQuery] = useState('')
  const [openQuestion, setOpenQuestion] = useState<string | null>(faqs[0].question)
  const searchRef = useRef<HTMLInputElement>(null)

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase()
    return faqs.filter(
      (faq) =>
        (category === ALL || faq.category === category) &&
        (!q ||
          faq.question.toLowerCase().includes(q) ||
          faq.answer.toLowerCase().includes(q) ||
          faq.category.toLowerCase().includes(q)),
    )
  }, [category, query])

  // "/" focuses the search, like a command palette
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null
      const typing =
        target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)
      if (e.key === '/' && !typing) {
        const section = document.getElementById('faq')
        const rect = section?.getBoundingClientRect()
        if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
          e.preventDefault()
          searchRef.current?.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const countFor = (cat: string) =>
    cat === ALL ? faqs.length : faqs.filter((faq) => faq.category === cat).length

  const selectCategory = (cat: string) => {
    setCategory(cat)
    const first = cat === ALL ? faqs[0] : faqs.find((faq) => faq.category === cat)
    setOpenQuestion(first?.question ?? null)
  }

  return (
    <section
      id="faq"
      className="section-alt relative overflow-hidden"
      aria-labelledby="faq-heading"
    >
      <div
        className="absolute inset-0 grid-pattern opacity-40 [mask-image:radial-gradient(ellipse_70%_60%_at_20%_10%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-32 -left-32 h-96 w-96 rounded-full bg-glow blur-3xl"
        aria-hidden="true"
      />

      <div className="container-narrow relative section-padding">
        <EditorialHeader
          index="06"
          label="FAQ"
          id="faq-heading"
          title="Questions,"
          highlight="answered clearly."
          description="The short answers to what people ask us most."
          aside={
            <span className="type-label hidden text-[11px] sm:inline">
              {faqs.length} answers
            </span>
          }
        />

        <div className="section-content grid gap-8 lg:grid-cols-12 lg:gap-12">
          {/* filter + CTA */}
          <aside className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <p className="type-label text-[11px]">Browse by topic</p>

              <LayoutGroup id="faq-filter">
                <div
                  className="-mx-4 mt-4 flex gap-2 overflow-x-auto px-4 pb-2 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
                  role="group"
                  aria-label="Filter questions by topic"
                >
                  {categories.map((cat) => {
                    const isActive = cat === category
                    const Icon = cat === ALL ? null : categoryIcons[cat]
                    return (
                      <button
                        key={cat}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => selectCategory(cat)}
                        className={`relative flex shrink-0 items-center gap-2.5 rounded-xl px-4 py-2.5 text-left text-sm font-medium whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 lg:w-full ${
                          isActive
                            ? 'text-inverse-foreground'
                            : 'border border-border/80 bg-elevated/70 text-foreground/75 hover:border-accent/25 hover:text-foreground lg:border-transparent lg:bg-transparent lg:hover:bg-elevated'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="faq-filter-pill"
                            className="absolute inset-0 rounded-xl bg-accent shadow-md shadow-accent/25"
                            transition={
                              reduced
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 34 }
                            }
                            aria-hidden="true"
                          />
                        )}
                        <span className="relative flex items-center gap-2.5">
                          {Icon ? (
                            <Icon className="h-4 w-4" />
                          ) : (
                            <span className="grid h-4 w-4 grid-cols-2 gap-0.5" aria-hidden="true">
                              {[0, 1, 2, 3].map((i) => (
                                <span key={i} className="rounded-[2px] bg-current opacity-80" />
                              ))}
                            </span>
                          )}
                          {cat}
                        </span>
                        <span
                          className={`relative ml-auto rounded-full px-2 py-0.5 text-[10px] font-semibold tabular-nums ${
                            isActive
                              ? 'bg-white/20 text-inverse-foreground'
                              : 'bg-elevated-2 text-muted'
                          }`}
                        >
                          {countFor(cat)}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </LayoutGroup>

              <motion.div
                className="relative mt-8 hidden overflow-hidden rounded-2xl border border-border/80 bg-inverse p-6 text-inverse-foreground lg:block"
                initial={reduced ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: 0.2 }}
              >
                <div
                  className="pointer-events-none absolute -right-16 -bottom-16 h-44 w-44 rounded-full bg-accent/40 blur-3xl"
                  aria-hidden="true"
                />
                <p className="type-label relative text-[10.5px] text-accent-light">
                  Still curious?
                </p>
                <p className="relative mt-2 text-xl font-semibold tracking-tight">
                  Ask us directly.
                </p>
                <p className="relative mt-2 text-sm leading-relaxed text-inverse-foreground/65">
                  Send a message and we’ll reply with clear next steps for your project.
                </p>
                <a
                  href="#contact"
                  className="group relative mt-5 inline-flex items-center gap-2 rounded-xl bg-accent-light px-4 py-2.5 text-sm font-semibold text-inverse transition-colors hover:bg-inverse-foreground"
                >
                  Send an inquiry
                  <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </motion.div>
            </div>
          </aside>

          {/* questions */}
          <div className="min-w-0 lg:col-span-8">
            {/* command-palette search */}
            <motion.div
              className="group/search relative mb-4 rounded-[1.25rem] bg-gradient-to-r from-accent/40 via-border to-accent-light/40 p-px shadow-[0_20px_44px_-30px_rgba(30,92,69,0.55)] focus-within:from-accent focus-within:to-accent-light"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease }}
            >
              <div className="flex items-center gap-3 rounded-[calc(1.25rem-1px)] bg-elevated/95 px-5 py-4 backdrop-blur">
                <serviceIcons.research className="h-5 w-5 shrink-0 text-accent" />
                <label htmlFor={`${baseId}-search`} className="sr-only">
                  Search questions
                </label>
                <input
                  ref={searchRef}
                  id={`${baseId}-search`}
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value)
                    setOpenQuestion(null)
                  }}
                  placeholder="Search — try “papers”, “process”, “React”…"
                  className="min-w-0 flex-1 bg-transparent text-base text-foreground placeholder:text-muted/70 focus:outline-none sm:text-lg [&::-webkit-search-cancel-button]:hidden"
                  autoComplete="off"
                />
                <AnimatePresence initial={false} mode="wait">
                  {query ? (
                    <motion.button
                      key="clear"
                      type="button"
                      onClick={() => {
                        setQuery('')
                        searchRef.current?.focus()
                      }}
                      className="rounded-full border border-border px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:border-accent/40 hover:text-accent"
                      initial={reduced ? false : { opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={reduced ? undefined : { opacity: 0, scale: 0.8 }}
                    >
                      Clear
                    </motion.button>
                  ) : (
                    <motion.kbd
                      key="kbd"
                      className="hidden rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-xs text-muted sm:inline-block"
                      initial={reduced ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduced ? undefined : { opacity: 0 }}
                      aria-hidden="true"
                    >
                      /
                    </motion.kbd>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>

            <p className="sr-only" aria-live="polite">
              {visible.length} {visible.length === 1 ? 'question' : 'questions'} shown
            </p>

            <AnimatePresence>
              {visible.length === 0 && (
                <motion.div
                  className="rounded-[1.25rem] border border-dashed border-border bg-elevated/60 px-6 py-10 text-center"
                  initial={reduced ? false : { opacity: 0, y: 8, filter: 'blur(4px)' }}
                  animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                  exit={reduced ? undefined : { opacity: 0 }}
                >
                  <p className="text-lg font-semibold text-foreground">No matching questions.</p>
                  <p className="mt-1 text-sm text-muted">
                    Try another word, or{' '}
                    <a href="#contact" className="font-medium text-accent underline-offset-4 hover:underline">
                      ask us directly
                    </a>
                    .
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            <ul className="space-y-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {visible.map((faq) => (
                  <FaqItem
                    key={faq.question}
                    faq={faq}
                    number={faqs.indexOf(faq) + 1}
                    open={openQuestion === faq.question}
                    onToggle={() =>
                      setOpenQuestion((current) =>
                        current === faq.question ? null : faq.question,
                      )
                    }
                    baseId={baseId}
                  />
                ))}
              </AnimatePresence>
            </ul>

            {/* mobile CTA */}
            <a
              href="#contact"
              className="group mt-6 flex items-center justify-between gap-4 rounded-2xl border border-border/80 bg-inverse px-5 py-4 text-inverse-foreground lg:hidden"
            >
              <span>
                <span className="block text-sm font-semibold">Still have questions?</span>
                <span className="block text-xs text-inverse-foreground/60">
                  Send us a message
                </span>
              </span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-light text-inverse">
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
