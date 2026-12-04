import { useRef, type PointerEvent, type ReactNode } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { navLinks } from '../data/content'
import { contactPeople } from '../data/contact'
import { IconArrowRight, IconArrowUp, IconMail, IconWhatsApp } from './Icons'
import Logo from './Logo'

const ease = [0.22, 1, 0.36, 1] as const

const serviceLinks = [
  { label: 'Research Support', href: '#services' },
  { label: 'Web Development', href: '#services' },
  { label: 'Mobile Development', href: '#services' },
  { label: 'UI/UX Design', href: '#services' },
  { label: 'Custom Solutions', href: '#services' },
]

const exploreLinks = navLinks.filter((link) => link.href !== '#home')

/* ------------------------------------------------------------------ */
/*  Text-roll link: letters slide up and are replaced on hover          */
/* ------------------------------------------------------------------ */

function RollText({ text }: { text: string }) {
  return (
    <>
      <span className="sr-only">{text}</span>
      <span className="relative inline-flex overflow-hidden" aria-hidden="true">
        {Array.from(text).map((ch, i) => {
          const c = ch === ' ' ? ' ' : ch
          return (
            <span
              key={i}
              className="relative inline-block transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-full group-focus-visible:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
              style={{ transitionDelay: `${i * 14}ms` }}
            >
              <span className="block">{c}</span>
              <span className="absolute top-full left-0 block text-accent-light">{c}</span>
            </span>
          )
        })}
      </span>
    </>
  )
}

function RollLink({
  href,
  children,
  external = false,
}: {
  href: string
  children: string
  external?: boolean
}) {
  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className="group inline-flex py-1 text-[15px] leading-tight text-inverse-foreground/75 transition-colors hover:text-inverse-foreground focus-visible:outline-none"
    >
      <RollText text={children} />
    </a>
  )
}

/* ------------------------------------------------------------------ */
/*  Magnetic CTA with rotating ring text                               */
/* ------------------------------------------------------------------ */

function MagneticCta() {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 16, mass: 0.5 })
  const sy = useSpring(y, { stiffness: 200, damping: 16, mass: 0.5 })
  const innerX = useTransform(sx, (v) => v * 0.45)
  const innerY = useTransform(sy, (v) => v * 0.45)

  const move = (e: PointerEvent<HTMLAnchorElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * 0.35)
    y.set((e.clientY - (r.top + r.height / 2)) * 0.35)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.a
      href="#contact"
      onPointerMove={move}
      onPointerLeave={reset}
      style={{ x: sx, y: sy }}
      className="group relative flex h-40 w-40 shrink-0 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-accent-light/40 sm:h-48 sm:w-48"
      aria-label="Start a project"
    >
      {/* rotating ring text */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        animate={reduced ? undefined : { rotate: 360 }}
        transition={{ duration: 18, ease: 'linear', repeat: Infinity }}
        aria-hidden="true"
      >
        <defs>
          <path id="footer-cta-ring" d="M100,100 m-86,0 a86,86 0 1,1 172,0 a86,86 0 1,1 -172,0" />
        </defs>
        <text className="fill-inverse-foreground/45 text-[13px] font-semibold tracking-[0.32em] uppercase">
          <textPath href="#footer-cta-ring">
            Start a project · Draft · Debug · Deliver ·
          </textPath>
        </text>
      </motion.svg>

      <span className="relative flex h-[68%] w-[68%] items-center justify-center overflow-hidden rounded-full bg-accent shadow-[0_24px_60px_-12px_rgba(42,122,92,0.65)]">
        <span
          className="absolute inset-0 scale-0 rounded-full bg-accent-light transition-transform duration-500 ease-out group-hover:scale-100"
          aria-hidden="true"
        />
        <motion.span
          style={{ x: innerX, y: innerY }}
          className="relative flex flex-col items-center gap-1 text-center text-inverse-foreground"
        >
          <IconArrowRight className="h-6 w-6 -rotate-45 transition-transform duration-500 group-hover:rotate-0" />
          <span className="text-sm leading-tight font-semibold">Let’s talk</span>
        </motion.span>
      </span>
    </motion.a>
  )
}

/* ------------------------------------------------------------------ */
/*  Giant wordmark with cursor spotlight                               */
/* ------------------------------------------------------------------ */

const wordmark = Array.from('Draft&Debug')

function Wordmark() {
  const reduced = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const mx = useMotionValue(-1000)
  const my = useMotionValue(-1000)
  const smx = useSpring(mx, { stiffness: 260, damping: 30 })
  const smy = useSpring(my, { stiffness: 260, damping: 30 })
  const mask = useMotionTemplate`radial-gradient(circle 240px at ${smx}px ${smy}px, black 0%, black 25%, transparent 72%)`

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const riseY = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['30%', '0%'])

  const track = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    mx.set(e.clientX - r.left)
    my.set(e.clientY - r.top)
  }
  const hide = () => {
    mx.set(-1000)
    my.set(-1000)
  }

  const textCls =
    'flex justify-center px-2 text-[clamp(3.5rem,17vw,17rem)] leading-[0.82] font-semibold tracking-[-0.06em] whitespace-nowrap select-none'

  return (
    <div
      ref={ref}
      className="relative overflow-hidden pt-4"
      onPointerMove={track}
      onPointerLeave={hide}
      aria-hidden="true"
    >
      <motion.div style={{ y: riseY }} className="relative">
        {/* base: dim letters that rise one by one */}
        <p className={textCls}>
          {wordmark.map((ch, i) => (
            <span
              key={i}
              className="-mb-[0.1em] inline-block overflow-hidden pb-[0.1em]"
            >
              <motion.span
                className={`inline-block ${
                  ch === '&'
                    ? 'text-accent-light/70'
                    : 'bg-gradient-to-b from-inverse-foreground/22 to-inverse-foreground/[0.03] bg-clip-text text-transparent'
                }`}
                initial={reduced ? false : { y: '100%' }}
                whileInView={{ y: '0%' }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease, delay: i * 0.05 }}
              >
                {ch}
              </motion.span>
            </span>
          ))}
        </p>

        {/* spotlight: bright copy revealed only around the cursor */}
        <motion.p
          className={`${textCls} pointer-events-none absolute inset-0`}
          style={{ maskImage: mask, WebkitMaskImage: mask }}
        >
          {wordmark.map((ch, i) => (
            <span
              key={i}
              className={`-mb-[0.1em] inline-block pb-[0.1em] ${
                ch === '&'
                  ? 'text-accent-light'
                  : 'bg-gradient-to-b from-inverse-foreground to-accent-light bg-clip-text text-transparent'
              }`}
            >
              {ch}
            </span>
          ))}
        </motion.p>
      </motion.div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Back-to-top with page progress ring                                */
/* ------------------------------------------------------------------ */

function BackToTop() {
  const { scrollYProgress } = useScroll()
  const reduced = useReducedMotion()
  return (
    <a
      href="#home"
      className="group relative flex h-11 w-11 items-center justify-center rounded-full text-inverse-foreground/80 transition-colors hover:text-inverse-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light/40"
      aria-label="Back to top"
    >
      <svg viewBox="0 0 48 48" className="absolute inset-0 h-full w-full -rotate-90" aria-hidden="true">
        <circle cx="24" cy="24" r="22" fill="none" stroke="rgba(245,245,244,0.12)" strokeWidth="2" />
        <motion.circle
          cx="24"
          cy="24"
          r="22"
          fill="none"
          stroke="var(--theme-accent-light)"
          strokeWidth="2"
          strokeLinecap="round"
          style={{ pathLength: reduced ? 1 : scrollYProgress }}
        />
      </svg>
      <IconArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
    </a>
  )
}

/* ------------------------------------------------------------------ */
/*  Column                                                             */
/* ------------------------------------------------------------------ */

function Column({ title, index, children }: { title: string; index: number; children: ReactNode }) {
  const reduced = useReducedMotion()
  return (
    <motion.div
      initial={reduced ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, ease, delay: index * 0.08 }}
      className="min-w-0"
    >
      <p className="text-[11px] font-semibold tracking-[0.14em] text-inverse-foreground/40 uppercase">
        {title}
      </p>
      <div className="mt-4">{children}</div>
    </motion.div>
  )
}

/* ------------------------------------------------------------------ */
/*  Footer                                                             */
/* ------------------------------------------------------------------ */

export default function Footer() {
  const reduced = useReducedMotion()
  const currentYear = new Date().getFullYear()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const glowX = useTransform(scrollYProgress, [0, 1], reduced ? ['0%', '0%'] : ['-25%', '25%'])

  return (
    <footer ref={ref} className="relative overflow-hidden bg-inverse text-inverse-foreground" role="contentinfo">
      {/* backdrop */}
      <motion.div
        style={{ x: glowX }}
        className="pointer-events-none absolute -top-48 left-1/4 h-[520px] w-[680px] rounded-full bg-accent/30 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(to_right,#f5f5f4_1px,transparent_1px),linear-gradient(to_bottom,#f5f5f4_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_70%_55%_at_50%_15%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-light/60 to-transparent"
        aria-hidden="true"
      />

      <div className="container-narrow relative px-4 pt-16 sm:px-8 sm:pt-20 lg:px-12">
        {/* CTA */}
        <div className="flex flex-col items-start justify-between gap-10 pb-12 md:flex-row md:items-center">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-accent-light uppercase backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-accent-light" />
              Next step
            </p>
            <h2 className="mt-5 text-[clamp(2.4rem,6vw,5rem)] leading-[0.98] font-semibold tracking-[-0.04em]">
              {['Got an idea?', 'Let’s make it real.'].map((line, i) => (
                <span key={line} className="-mb-[0.18em] block overflow-hidden pt-[0.04em] pb-[0.18em]">
                  <motion.span
                    className={`block ${
                      i === 1
                        ? '-mb-[0.12em] bg-gradient-to-r from-accent-light via-inverse-foreground to-accent-light bg-clip-text pb-[0.12em] text-transparent'
                        : ''
                    }`}
                    initial={reduced ? false : { y: '110%' }}
                    whileInView={{ y: '0%' }}
                    viewport={{ once: true, margin: '-40px' }}
                    transition={{ duration: 0.9, ease, delay: i * 0.12 }}
                  >
                    {line}
                  </motion.span>
                </span>
              ))}
            </h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-inverse-foreground/60">
              Research support, a new build, or both — tell us what you need and we’ll reply with a
              clear next step.
            </p>
          </div>

          <motion.div
            className="self-center md:self-auto"
            initial={reduced ? false : { opacity: 0, scale: 0.5, rotate: -30 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease, delay: 0.2 }}
          >
            <MagneticCta />
          </motion.div>
        </div>

        {/* columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 border-t border-white/10 py-12 lg:grid-cols-12 lg:gap-8">
          <div className="col-span-2 lg:col-span-4">
            <a
              href="#home"
              className="inline-flex rounded-xl bg-surface px-3 py-2 shadow-lg shadow-black/30 transition-transform duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-light/40"
            >
              <Logo variant="footer" />
            </a>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-inverse-foreground/55">
              A small studio for research support and software development. Papers, websites, and
              apps — done with care.
            </p>
          </div>

          <div className="lg:col-span-2">
            <Column title="Explore" index={0}>
              <ul className="space-y-1">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <RollLink href={link.href}>{link.label}</RollLink>
                  </li>
                ))}
              </ul>
            </Column>
          </div>

          <div className="lg:col-span-3">
            <Column title="Services" index={1}>
              <ul className="space-y-1">
                {serviceLinks.map((link) => (
                  <li key={link.label}>
                    <RollLink href={link.href}>{link.label}</RollLink>
                  </li>
                ))}
              </ul>
            </Column>
          </div>

          <div className="col-span-2 lg:col-span-3">
            <Column title="Direct contact" index={2}>
              <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {contactPeople.map((person) => (
                  <li key={person.id} className="min-w-0">
                    <p className="text-sm font-semibold">
                      {person.shortName}{' '}
                      <span className="font-normal text-inverse-foreground/45">· {person.role}</span>
                    </p>
                    <div className="mt-2 flex flex-col gap-1">
                      <a
                        href={person.whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-2 text-sm text-inverse-foreground/70 transition-colors hover:text-inverse-foreground"
                        aria-label={`WhatsApp ${person.shortName} at ${person.phone}`}
                      >
                        <IconWhatsApp className="h-4 w-4 shrink-0 text-accent-light" />
                        <RollText text={person.phone} />
                      </a>
                      <a
                        href={`mailto:${person.email}`}
                        className="inline-flex min-w-0 items-center gap-2 text-sm text-inverse-foreground/70 transition-colors hover:text-accent-light"
                        aria-label={`Email ${person.shortName} at ${person.email}`}
                      >
                        <IconMail className="h-4 w-4 shrink-0 text-accent-light" />
                        <span className="truncate">{person.email}</span>
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </Column>
          </div>
        </div>
      </div>

      {/* signature wordmark */}
      <Wordmark />

      {/* bottom bar */}
      <div className="relative border-t border-white/10">
        <div className="container-narrow flex flex-col items-center justify-between gap-4 px-4 py-4 sm:flex-row sm:px-8 lg:px-12">
          <p className="text-xs text-inverse-foreground/45">
            &copy; {currentYear} dNd (Draft&amp;Debug). All rights reserved.
          </p>
          <div className="flex items-center gap-5 text-xs font-medium">
            <a href="#contact" className="group inline-flex text-inverse-foreground/55 hover:text-inverse-foreground">
              <RollText text="Contact" />
            </a>
            <a href="#faq" className="group inline-flex text-inverse-foreground/55 hover:text-inverse-foreground">
              <RollText text="FAQ" />
            </a>
            <BackToTop />
          </div>
        </div>
      </div>
    </footer>
  )
}
