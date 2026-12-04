import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from 'react'
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { contactPeople } from '../data/contact'
import { budgetRanges, projectTypes } from '../data/content'
import { IconArrowRight, IconCheck, IconMail, IconWhatsApp } from './Icons'
import EditorialHeader from './EditorialHeader'

const ease = [0.22, 1, 0.36, 1] as const

type Person = (typeof contactPeople)[number]
type PersonId = Person['id']
type Channel = 'whatsapp' | 'email'
type ProjectType = (typeof projectTypes)[number]
type Budget = (typeof budgetRanges)[number]

const TOTAL = 4

function waUrl(phone: string, text: string) {
  return `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`
}

function mailUrl(email: string, subject: string, body: string) {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

function initialsOf(name: string) {
  return name
    .split(' ')
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
}

/* ------------------------------------------------------------------ */
/*  Animated mesh backdrop                                             */
/* ------------------------------------------------------------------ */

function Mesh() {
  const reduced = useReducedMotion()
  const blobs = [
    { cls: 'left-[-10%] top-[5%] h-[520px] w-[520px] bg-accent/20', x: [0, 120, -40, 0], y: [0, 80, 140, 0], d: 26 },
    { cls: 'right-[-8%] top-[20%] h-[460px] w-[460px] bg-accent-light/20', x: [0, -140, -60, 0], y: [0, 120, -40, 0], d: 30 },
    { cls: 'left-[30%] bottom-[-10%] h-[420px] w-[420px] bg-accent-muted', x: [0, 80, -120, 0], y: [0, -100, -30, 0], d: 22 },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {blobs.map((b, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full blur-[90px] ${b.cls}`}
          animate={reduced ? undefined : { x: b.x, y: b.y, scale: [1, 1.15, 0.95, 1] }}
          transition={{ duration: b.d, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
      <div className="absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_75%_65%_at_50%_45%,black,transparent)]" />
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Chat atoms                                                         */
/* ------------------------------------------------------------------ */

function BotAvatar() {
  return (
    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-light to-accent text-[10px] font-bold tracking-tight text-inverse-foreground shadow-[0_6px_16px_-6px_rgba(30,92,69,0.7)]">
      dNd
    </span>
  )
}

function BotBubble({ children, fresh }: { children: ReactNode; fresh: boolean }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className="flex items-end gap-2.5"
      initial={fresh && !reduced ? { opacity: 0, y: 14, scale: 0.96 } : false}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.45, ease }}
    >
      <BotAvatar />
      <div className="max-w-[85%] rounded-2xl rounded-bl-md border border-border/70 bg-elevated px-4 py-3 text-[14px] leading-relaxed text-foreground shadow-[0_10px_24px_-18px_rgba(20,20,20,0.4)]">
        {children}
      </div>
    </motion.div>
  )
}

function TypingBubble() {
  return (
    <motion.div
      className="flex items-end gap-2.5"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -4 }}
      transition={{ duration: 0.25 }}
      aria-hidden="true"
    >
      <BotAvatar />
      <div className="flex gap-1.5 rounded-2xl rounded-bl-md border border-border/70 bg-elevated px-4 py-3.5">
        {[0, 1, 2].map((d) => (
          <motion.span
            key={d}
            className="h-2 w-2 rounded-full bg-accent/70"
            animate={{ y: [0, -4, 0], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 0.7, repeat: Infinity, delay: d * 0.14 }}
          />
        ))}
      </div>
    </motion.div>
  )
}

function UserBubble({
  children,
  onEdit,
  fresh,
}: {
  children: ReactNode
  onEdit: () => void
  fresh: boolean
}) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      className="group flex items-center justify-end gap-2"
      initial={fresh && !reduced ? { opacity: 0, x: 24, scale: 0.9 } : false}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
    >
      <button
        type="button"
        onClick={onEdit}
        className="rounded-full px-2 py-1 text-[11px] font-medium text-muted opacity-0 transition-opacity group-hover:opacity-100 hover:text-accent focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
      >
        Edit
      </button>
      <div className="max-w-[80%] rounded-2xl rounded-br-md bg-gradient-to-br from-accent to-accent-light px-4 py-2.5 text-[14px] leading-relaxed whitespace-pre-line text-inverse-foreground shadow-[0_12px_26px_-12px_rgba(42,122,92,0.7)]">
        {children}
      </div>
    </motion.div>
  )
}

function Chips<T extends string>({
  options,
  value,
  onPick,
  label,
}: {
  options: readonly T[]
  value: T | null
  onPick: (v: T) => void
  label: string
}) {
  const reduced = useReducedMotion()
  return (
    <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2">
      {options.map((option, i) => {
        const active = value === option
        return (
          <motion.button
            key={option}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onPick(option)}
            initial={reduced ? false : { opacity: 0, y: 12, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease, delay: i * 0.04 }}
            whileHover={reduced ? undefined : { y: -2 }}
            whileTap={reduced ? undefined : { scale: 0.94 }}
            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2.5 text-[13.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40 ${
              active
                ? 'border-transparent bg-accent text-inverse-foreground'
                : 'border-border bg-elevated text-foreground/80 hover:border-accent/50 hover:bg-accent-muted/60 hover:text-foreground'
            }`}
          >
            {active && <IconCheck className="h-3.5 w-3.5" />}
            {option}
          </motion.button>
        )
      })}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Progress ring                                                      */
/* ------------------------------------------------------------------ */

function ProgressRing({ value }: { value: number }) {
  const reduced = useReducedMotion()
  return (
    <div className="relative h-28 w-28 shrink-0">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="60" cy="60" r="52" fill="none" stroke="var(--theme-border)" strokeWidth="8" />
        <motion.circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          stroke="url(#contact-ring)"
          strokeWidth="8"
          strokeLinecap="round"
          initial={false}
          animate={{ pathLength: Math.max(value, 0.001) }}
          transition={reduced ? { duration: 0 } : { duration: 0.8, ease }}
        />
        <defs>
          <linearGradient id="contact-ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--theme-accent)" />
            <stop offset="100%" stopColor="var(--theme-accent-light)" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-semibold tracking-tight text-foreground tabular-nums">
          {Math.round(value * 100)}%
        </span>
        <span className="text-[10px] font-semibold tracking-[0.14em] text-muted uppercase">
          brief
        </span>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Conversational builder                                             */
/* ------------------------------------------------------------------ */

function Conversation() {
  const reduced = useReducedMotion()
  const uid = useId()
  const [step, setStep] = useState(0)
  const [botTyping, setBotTyping] = useState(false)
  const [freshFrom, setFreshFrom] = useState(0)
  const [type, setType] = useState<ProjectType | null>(null)
  const [budget, setBudget] = useState<Budget | null>(null)
  const [budgetSkipped, setBudgetSkipped] = useState(false)
  const [name, setName] = useState('')
  const [details, setDetails] = useState('')
  const [detailsDone, setDetailsDone] = useState(false)
  const [personId, setPersonId] = useState<PersonId | null>(null)
  const [showError, setShowError] = useState(false)
  const [sentVia, setSentVia] = useState<Channel | null>(null)
  const threadRef = useRef<HTMLDivElement>(null)

  const suggested: PersonId = type === 'Research Support' ? 'jan' : 'ralph'
  const person = contactPeople.find((p) => p.id === (personId ?? suggested)) ?? contactPeople[0]
  const suggestedPerson = contactPeople.find((p) => p.id === suggested) ?? contactPeople[0]

  const message = useMemo(() => {
    const lines = ['Hi dNd! I would like to inquire about your services.']
    if (name.trim()) lines.push(`My name is ${name.trim()}.`)
    if (type) lines.push(`Project type: ${type}`)
    if (budget) lines.push(`Budget: ${budget}`)
    if (details.trim()) lines.push('', details.trim())
    return lines.join('\n')
  }, [name, type, budget, details])

  const subject = `Project inquiry${type ? ` — ${type}` : ''}${name.trim() ? ` (${name.trim()})` : ''}`
  const errorId = `${uid}-error`

  const answered = [!!type, !!budget || budgetSkipped, detailsDone, !!personId].filter(Boolean).length
  const progress = answered / TOTAL

  // The studio "types" before every new question.
  useEffect(() => {
    if (!botTyping) return
    const t = window.setTimeout(() => setBotTyping(false), 750)
    return () => window.clearTimeout(t)
  }, [botTyping])

  // Keep the newest message in view (inside the chat only — never the page).
  useEffect(() => {
    const el = threadRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: reduced ? 'auto' : 'smooth' })
  }, [step, botTyping, reduced, sentVia])

  const advance = (from: number) => {
    setFreshFrom(from)
    setBotTyping(!reduced)
    setStep(from + 1)
  }

  const editStep = (s: number) => {
    setFreshFrom(s)
    setSentVia(null)
    setStep(s)
  }

  const handleSend = (channel: Channel) => (e: MouseEvent<HTMLAnchorElement>) => {
    if (!type) {
      e.preventDefault()
      setShowError(true)
      editStep(0)
      return
    }
    setShowError(false)
    setSentVia(channel)
  }

  const restart = () => {
    setType(null)
    setBudget(null)
    setBudgetSkipped(false)
    setName('')
    setDetails('')
    setDetailsDone(false)
    setPersonId(null)
    setSentVia(null)
    setFreshFrom(0)
    setBotTyping(!reduced)
    setStep(0)
  }

  const questions: ReactNode[] = [
    <>
      Hi there — thanks for stopping by. <strong className="font-semibold">What can we help you with?</strong>
    </>,
    <>Nice. Roughly what budget are you working with? <span className="text-muted">(Optional)</span></>,
    <>Got it. What’s your name, and is there anything we should know — timeline, goals, deadlines?</>,
    <>
      Who should reply? For this, we’d suggest{' '}
      <strong className="font-semibold">{suggestedPerson.shortName}</strong> ({suggestedPerson.role}).
    </>,
    <>Here’s your message. Send it wherever you like — we’ll reply with next steps.</>,
  ]

  const answers: ReactNode[] = [
    type,
    budget ?? 'Skip for now',
    [name.trim() && `I’m ${name.trim()}.`, details.trim()].filter(Boolean).join('\n') || 'Nothing to add yet',
    `${person.shortName}, please`,
  ]

  const thread: ReactNode[] = []
  for (let s = 0; s <= step; s++) {
    const isCurrent = s === step
    if (isCurrent && botTyping) {
      thread.push(<TypingBubble key={`typing-${s}`} />)
      break
    }
    thread.push(
      <BotBubble key={`q-${s}`} fresh={s >= freshFrom}>
        {questions[s]}
      </BotBubble>,
    )
    if (!isCurrent && s < TOTAL) {
      thread.push(
        <UserBubble key={`a-${s}`} fresh={s >= freshFrom} onEdit={() => editStep(s)}>
          {answers[s]}
        </UserBubble>,
      )
    }
  }
  if (step === TOTAL && !botTyping) {
    thread.push(
      <motion.div
        key="final"
        className="ml-10 rounded-2xl border border-accent/25 bg-accent-muted/40 p-4"
        initial={reduced ? false : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease, delay: 0.15 }}
      >
        <p className="text-[10px] font-semibold tracking-[0.14em] text-accent uppercase">
          To {person.shortName} · {person.role}
        </p>
        <p className="mt-2 text-[13.5px] leading-relaxed whitespace-pre-line text-foreground/85">
          {message}
        </p>
      </motion.div>,
    )
  }

  const dock = (() => {
    if (botTyping) {
      return (
        <p className="py-3 text-center text-[13px] text-muted" aria-hidden="true">
          dNd is typing…
        </p>
      )
    }
    switch (step) {
      case 0:
        return (
          <>
            <Chips
              label="Project type"
              options={projectTypes}
              value={type}
              onPick={(v) => {
                setType(v)
                setShowError(false)
                advance(0)
              }}
            />
            {showError && (
              <p id={errorId} role="alert" className="mt-3 text-[13px] font-medium text-red-600">
                Pick a project type so we know who should reply.
              </p>
            )}
          </>
        )
      case 1:
        return (
          <div className="flex flex-col gap-3">
            <Chips
              label="Budget range"
              options={budgetRanges}
              value={budget}
              onPick={(v) => {
                setBudget(v)
                setBudgetSkipped(false)
                advance(1)
              }}
            />
            <button
              type="button"
              onClick={() => {
                setBudget(null)
                setBudgetSkipped(true)
                advance(1)
              }}
              className="self-start rounded-full px-3 py-1.5 text-[13px] font-medium text-muted underline-offset-4 hover:text-accent hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
            >
              Skip for now →
            </button>
          </div>
        )
      case 2:
        return (
          <form
            className="grid gap-2.5"
            onSubmit={(e) => {
              e.preventDefault()
              setDetailsDone(true)
              advance(2)
            }}
          >
            <label htmlFor={`${uid}-name`} className="sr-only">
              Your name
            </label>
            <input
              id={`${uid}-name`}
              value={name}
              onChange={(e) => setName(e.target.value)}
              autoComplete="name"
              placeholder="Your name"
              className="w-full rounded-2xl border border-border bg-elevated px-4 py-3 text-[15px] text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-accent/60 focus:shadow-[0_0_0_4px_rgba(30,92,69,0.10)]"
            />
            <div className="flex items-end gap-2">
              <label htmlFor={`${uid}-details`} className="sr-only">
                Timeline, goals, anything we should know
              </label>
              <textarea
                id={`${uid}-details`}
                rows={2}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="Timeline, goals, anything we should know"
                className="min-w-0 flex-1 resize-none rounded-2xl border border-border bg-elevated px-4 py-3 text-[15px] text-foreground outline-none transition-[border-color,box-shadow] placeholder:text-muted/70 focus:border-accent/60 focus:shadow-[0_0_0_4px_rgba(30,92,69,0.10)]"
              />
              <motion.button
                type="submit"
                whileHover={reduced ? undefined : { scale: 1.06 }}
                whileTap={reduced ? undefined : { scale: 0.92 }}
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent text-inverse-foreground shadow-[0_10px_24px_-8px_rgba(30,92,69,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
                aria-label="Send answer"
              >
                <IconArrowRight className="h-5 w-5 -rotate-45" />
              </motion.button>
            </div>
          </form>
        )
      case 3:
        return (
          <div role="radiogroup" aria-label="Who should reply" className="grid gap-2 sm:grid-cols-2">
            {contactPeople.map((p, i) => (
              <motion.button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={personId === p.id}
                onClick={() => {
                  setPersonId(p.id)
                  advance(3)
                }}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, ease, delay: i * 0.06 }}
                whileHover={reduced ? undefined : { y: -2 }}
                className="flex items-center gap-3 rounded-2xl border border-border bg-elevated p-3 text-left transition-colors hover:border-accent/50 hover:bg-accent-muted/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-[13px] font-bold text-accent">
                  {initialsOf(p.name)}
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                    {p.shortName}
                    {p.id === suggested && (
                      <span className="rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-inverse-foreground uppercase">
                        Suggested
                      </span>
                    )}
                  </span>
                  <span className="block truncate text-xs text-muted">{p.role}</span>
                </span>
              </motion.button>
            ))}
          </div>
        )
      default:
        return (
          <div className="grid gap-2.5">
            <div className="grid gap-2 sm:grid-cols-2">
              <a
                href={waUrl(person.phone, message)}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSend('whatsapp')}
                aria-describedby={showError ? errorId : undefined}
                className="group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-2xl bg-accent px-4 py-3.5 text-sm font-semibold text-inverse-foreground shadow-[0_14px_30px_-12px_rgba(30,92,69,0.7)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/50"
              >
                <span
                  className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full"
                  aria-hidden="true"
                />
                <IconWhatsApp className="h-4 w-4" />
                Send on WhatsApp
              </a>
              <a
                href={mailUrl(person.email, subject, message)}
                onClick={handleSend('email')}
                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-border bg-elevated px-4 py-3.5 text-sm font-semibold text-foreground transition-all hover:-translate-y-0.5 hover:border-accent/40 hover:bg-accent-muted/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              >
                <IconMail className="h-4 w-4 text-accent" />
                Send by email
              </a>
            </div>
            <div className="flex items-center justify-between gap-3">
              <AnimatePresence>
                {sentVia && (
                  <motion.p
                    role="status"
                    initial={{ opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex items-center gap-1.5 text-[13px] text-accent"
                  >
                    <IconCheck className="h-4 w-4" />
                    Opened {sentVia === 'whatsapp' ? 'WhatsApp' : 'your email app'} — just hit send.
                  </motion.p>
                )}
              </AnimatePresence>
              <button
                type="button"
                onClick={restart}
                className="ml-auto rounded-full px-3 py-1.5 text-[12px] font-medium text-muted hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40"
              >
                Start over
              </button>
            </div>
          </div>
        )
    }
  })()

  const brief = [
    { label: 'Project', value: type },
    { label: 'Budget', value: budget ?? (budgetSkipped ? 'To be discussed' : null) },
    { label: 'Name', value: name.trim() || (detailsDone ? '—' : null) },
    { label: 'Reply from', value: personId ? person.shortName : null },
  ]

  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      {/* chat window */}
      <motion.div
        className="relative min-w-0 lg:order-2 lg:col-span-7"
        initial={reduced ? false : { opacity: 0, y: 40, scale: 0.97 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.9, ease }}
      >
        <div
          className="pointer-events-none absolute -inset-px rounded-[2rem] bg-gradient-to-br from-accent/50 via-border to-accent-light/40"
          aria-hidden="true"
        />
        <div className="relative flex flex-col overflow-hidden rounded-[2rem] bg-elevated-2/80 shadow-[0_40px_90px_-40px_rgba(20,20,20,0.45)] backdrop-blur-xl">
          {/* header */}
          <div className="flex items-center gap-3 border-b border-border/70 bg-elevated/70 px-5 py-4">
            <span className="relative">
              <BotAvatar />
              <span className="absolute -right-0.5 -bottom-0.5 h-2.5 w-2.5 rounded-full border-2 border-elevated bg-accent-light" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground">dNd studio</p>
              <p className="h-4 text-[11px] text-muted" aria-hidden="true">
                {botTyping ? <span className="text-accent">typing…</span> : 'Project inquiry'}
              </p>
            </div>
            <div className="ml-auto flex items-center gap-1" aria-hidden="true">
              {Array.from({ length: TOTAL }).map((_, i) => (
                <motion.span
                  key={i}
                  className="h-1.5 rounded-full"
                  animate={{
                    width: i === Math.min(step, TOTAL - 1) && step < TOTAL ? 22 : 8,
                    backgroundColor:
                      i < answered ? 'var(--theme-accent)' : 'var(--theme-border)',
                  }}
                  transition={{ duration: 0.4, ease }}
                />
              ))}
            </div>
          </div>

          {/* thread */}
          <div
            ref={threadRef}
            className="flex h-[360px] flex-col gap-4 overflow-y-auto px-4 py-5 [scrollbar-width:thin] sm:h-[400px] sm:px-6"
            aria-live="polite"
          >
            <AnimatePresence initial={false}>{thread}</AnimatePresence>
          </div>

          {/* dock */}
          <div className="border-t border-border/70 bg-elevated/80 p-4 sm:p-5">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={botTyping ? 'typing' : `step-${step}`}
                initial={reduced ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? { opacity: 0 } : { opacity: 0, y: -8 }}
                transition={{ duration: 0.3, ease }}
              >
                {dock}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>

      {/* side: progress + brief + direct */}
      <div className="flex min-w-0 flex-col gap-4 lg:order-1 lg:col-span-5">
        <motion.div
          className="relative overflow-hidden rounded-[1.75rem] border border-border/80 bg-elevated/70 p-5 shadow-[0_20px_50px_-35px_rgba(20,20,20,0.4)] backdrop-blur-xl sm:p-6"
          initial={reduced ? false : { opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease, delay: 0.1 }}
        >
          <div className="flex items-center gap-5">
            <ProgressRing value={progress} />
            <div className="min-w-0">
              <p className="text-[11px] font-semibold tracking-[0.14em] text-accent uppercase">
                Your brief
              </p>
              <p className="mt-1 text-lg leading-snug font-semibold tracking-tight text-foreground">
                {answered === TOTAL ? 'Ready to send.' : `${TOTAL - answered} quick question${TOTAL - answered === 1 ? '' : 's'} left`}
              </p>
              <p className="mt-1 text-[13px] text-muted">Answers build your message as you go.</p>
            </div>
          </div>
          <dl className="mt-5 grid grid-cols-2 gap-2">
            {brief.map((item) => (
              <div
                key={item.label}
                className={`rounded-xl border px-3 py-2.5 transition-colors duration-300 ${
                  item.value ? 'border-accent/25 bg-accent-muted/50' : 'border-dashed border-border bg-transparent'
                }`}
              >
                <dt className="text-[10px] font-semibold tracking-[0.12em] text-muted uppercase">
                  {item.label}
                </dt>
                <dd className="mt-0.5 h-5 truncate text-[13px] font-medium text-foreground">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={item.value ?? 'empty'}
                      className="block truncate"
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.25 }}
                    >
                      {item.value ?? <span className="text-muted/60">—</span>}
                    </motion.span>
                  </AnimatePresence>
                </dd>
              </div>
            ))}
          </dl>
        </motion.div>

        <div>
          <p className="type-label mb-2.5 text-[11px]">Or reach us directly</p>
          <ul className="grid gap-2.5" aria-label="Direct contact">
            {contactPeople.map((p, i) => (
              <DirectRow key={p.id} person={p} index={i} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Slim direct-contact row                                            */
/* ------------------------------------------------------------------ */

function DirectRow({ person, index }: { person: Person; index: number }) {
  const reduced = useReducedMotion()
  const iconBtn =
    'flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-border bg-elevated text-accent transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:bg-accent hover:text-inverse-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/40'
  return (
    <motion.li
      className="flex items-center gap-3 rounded-2xl border border-border/80 bg-elevated/70 p-3 pr-3.5 backdrop-blur-xl transition-colors hover:border-accent/30"
      initial={reduced ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease, delay: 0.15 + index * 0.08 }}
    >
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-muted text-[13px] font-bold text-accent">
        {initialsOf(person.name)}
      </span>
      <div className="min-w-0 flex-1">
        <p className="truncate text-sm font-semibold text-foreground">{person.name}</p>
        <p className="truncate text-xs text-muted">
          {person.role} · {person.phone}
        </p>
      </div>
      <a
        href={person.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={iconBtn}
        aria-label={`Message ${person.name} on WhatsApp at ${person.phone}`}
      >
        <IconWhatsApp className="h-4 w-4" />
      </a>
      <a
        href={`mailto:${person.email}`}
        className={iconBtn}
        aria-label={`Email ${person.name} at ${person.email}`}
      >
        <IconMail className="h-4 w-4" />
      </a>
    </motion.li>
  )
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export default function Contact() {
  const reduced = useReducedMotion()
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const meshY = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [60, -60])

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative overflow-hidden border-t border-border bg-surface"
      aria-labelledby="contact-heading"
    >
      <motion.div style={{ y: meshY }} className="absolute -inset-y-16 inset-x-0">
        <Mesh />
      </motion.div>

      <div className="container-narrow relative section-padding">
        <EditorialHeader
          id="contact-heading"
          index="08"
          label="Contact"
          title="Have a draft?"
          highlight="Let’s debug it together."
          description="Answer four quick questions in the chat. Your message writes itself — then send it on WhatsApp or email."
          aside={
            <span className="inline-flex items-center gap-2 text-[11px] font-medium text-foreground/70">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-40" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Booking new projects
            </span>
          }
        />

        <div className="mt-10 sm:mt-12">
          <Conversation />
        </div>
      </div>
    </section>
  )
}
