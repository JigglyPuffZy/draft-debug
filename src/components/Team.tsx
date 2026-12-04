import { useEffect, useState, type PointerEvent } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'framer-motion'
import { teamMembers } from '../data/content'
import { memberProfiles } from '../data/memberProfiles'
import MemberInfoModal from './MemberInfoModal'
import EditorialHeader from './EditorialHeader'
import { IconArrowRight, IconCheck, IconCode, serviceIcons } from './Icons'

const ease = [0.22, 1, 0.36, 1] as const

const memberIcons = [IconCode, serviceIcons.research] as const

const memberMeta = [
  {
    label: 'Development lead',
    skills: null,
  },
  {
    label: 'Research lead',
    skills: ['Paper editing', 'Methodology review', 'Citation & formatting', 'Documentation'],
  },
] as const

type Member = (typeof teamMembers)[number]

const MAX_FOCUS = 3
const MAX_CHIPS = 5

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter((part) => part.length > 1 && !['D.', 'P.'].includes(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
}

function useIsDesktop() {
  const [desktop, setDesktop] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px)').matches,
  )
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)')
    const onChange = () => setDesktop(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return desktop
}

/* ------------------------------------------------------------------ */
/*  One member card — expands on hover / focus (desktop)                */
/* ------------------------------------------------------------------ */

function MemberCard({
  member,
  index,
  active,
  onActivate,
  onViewInfo,
}: {
  member: Member
  index: number
  active: boolean
  onActivate: () => void
  onViewInfo: (id: string) => void
}) {
  const reduced = useReducedMotion()
  const desktop = useIsDesktop()
  const open = active || !desktop
  const [failed, setFailed] = useState(false)
  const meta = memberMeta[index]
  const firstName = member.name.split(' ')[0]
  const Icon = memberIcons[index]
  const hasProfile = Boolean(memberProfiles[member.id])

  const skills: readonly string[] =
    member.technologies.length > 0 ? member.technologies : (meta.skills ?? [])
  const chips = skills.slice(0, MAX_CHIPS)
  const extraChips = skills.length - chips.length
  const focus = member.focus.slice(0, MAX_FOCUS)

  // subtle 3D tilt + moving sheen
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 150, damping: 20 })
  const sy = useSpring(py, { stiffness: 150, damping: 20 })
  const rotateY = useTransform(sx, [0, 1], [-3.5, 3.5])
  const rotateX = useTransform(sy, [0, 1], [3, -3])
  const sheenX = useTransform(sx, (v) => `${v * 100}%`)
  const sheenY = useTransform(sy, (v) => `${v * 100}%`)
  const sheen = useMotionTemplate`radial-gradient(520px circle at ${sheenX} ${sheenY}, rgba(255,255,255,0.12), transparent 60%)`

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (reduced || e.pointerType !== 'mouse') return
    const r = e.currentTarget.getBoundingClientRect()
    px.set((e.clientX - r.left) / r.width)
    py.set((e.clientY - r.top) / r.height)
  }
  const onLeave = () => {
    px.set(0.5)
    py.set(0.5)
  }

  return (
    <motion.article
      aria-labelledby={`team-member-${member.id}`}
      onPointerEnter={(e) => e.pointerType === 'mouse' && onActivate()}
      onFocusCapture={onActivate}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`group relative isolate flex min-w-0 flex-col overflow-hidden rounded-[2rem] bg-inverse text-inverse-foreground shadow-[0_40px_90px_-40px_rgba(20,20,20,0.55)] ring-1 ring-inverse-foreground/10 transition-[flex-grow] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] lg:h-[600px] lg:basis-0 ${
        active ? 'lg:grow-[1.6]' : 'lg:grow'
      }`}
      style={reduced ? undefined : { rotateX, rotateY, transformPerspective: 1400 }}
      initial={reduced ? false : { opacity: 0, y: 40, clipPath: 'inset(12% 0% 0% 0% round 2rem)' }}
      whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0% round 2rem)' }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: 1, ease, delay: index * 0.12 }}
    >
      {/* portrait */}
      <div className="relative aspect-[4/5] w-full overflow-hidden sm:aspect-[16/12] lg:absolute lg:inset-0 lg:aspect-auto">
        {member.image && !failed ? (
          <img
            src={member.image}
            alt={`Portrait of ${member.name}`}
            className={`absolute inset-0 h-full w-full object-cover object-top transition-[transform,filter] duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
              active ? 'scale-100 grayscale-0' : 'scale-[1.08] lg:grayscale'
            }`}
            loading="lazy"
            decoding="async"
            onError={() => setFailed(true)}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-inverse via-accent to-accent-light">
            <span className="text-7xl font-semibold tracking-tight">{getInitials(member.name)}</span>
          </div>
        )}
        <div
          className="absolute inset-0 bg-gradient-to-t from-inverse via-inverse/45 to-transparent lg:via-inverse/55"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(42,122,92,0.35),transparent_55%)]"
          aria-hidden="true"
        />
      </div>

      {!reduced && (
        <motion.div
          className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{ background: sheen }}
          aria-hidden="true"
        />
      )}

      {/* huge vertical first name — shown while the panel is collapsed */}
      <span
        className={`pointer-events-none absolute top-20 left-4 z-10 hidden rotate-180 text-[6rem] leading-none font-semibold tracking-[-0.05em] text-transparent uppercase transition-[opacity,transform] duration-700 select-none [writing-mode:vertical-rl] lg:block ${
          active ? 'translate-x-[-40%] opacity-0' : 'opacity-100'
        }`}
        style={{ WebkitTextStroke: '1.5px rgba(245,245,244,0.55)' }}
        aria-hidden="true"
      >
        {firstName}
      </span>

      {/* top bar */}
      <div className="absolute inset-x-0 top-0 z-20 flex items-start justify-between p-5 sm:p-6">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] uppercase backdrop-blur-md">
          <Icon className="h-3.5 w-3.5 text-accent-light" />
          {meta.label}
        </span>
      </div>

      {/* content */}
      <div className="relative z-20 -mt-24 flex flex-col p-5 sm:-mt-28 sm:p-7 lg:absolute lg:inset-x-0 lg:bottom-0 lg:mt-0 lg:p-8">
        <p className="text-[11px] font-semibold tracking-[0.16em] text-accent-light uppercase">
          {member.role}
        </p>
        <h3
          id={`team-member-${member.id}`}
          className="mt-2 text-[clamp(1.75rem,2.7vw,2.6rem)] leading-[1.02] font-semibold tracking-[-0.035em] text-balance"
        >
          {member.name}
        </h3>

        {/* details: always open on mobile, revealed on desktop when active */}
        <div
          className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            active
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0'
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <p className="mt-4 max-w-lg text-base leading-relaxed text-inverse-foreground/75 sm:text-lg sm:leading-snug">
              “{member.quote}”
            </p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-3">
              {focus.map((item, i) => (
                <motion.li
                  key={item}
                  className="flex items-start gap-2 rounded-xl border border-white/10 bg-white/[0.06] px-3 py-2.5 text-[13px] leading-snug text-inverse-foreground/90 backdrop-blur-md"
                  initial={false}
                  animate={
                    reduced || open
                      ? { opacity: 1, y: 0, filter: 'blur(0px)' }
                      : { opacity: 0, y: 14, filter: 'blur(6px)' }
                  }
                  transition={{ duration: 0.55, ease, delay: open ? 0.2 + i * 0.08 : 0 }}
                >
                  <IconCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-light" />
                  {item}
                </motion.li>
              ))}
            </ul>

            {chips.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Skills">
                {chips.map((tag, i) => (
                  <motion.li
                    key={tag}
                    className="rounded-full border border-accent-light/30 bg-accent/30 px-2.5 py-1 text-[11px] font-medium text-inverse-foreground/90"
                    initial={false}
                    animate={
                      reduced || open ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }
                    }
                    transition={{ duration: 0.4, ease, delay: open ? 0.45 + i * 0.04 : 0 }}
                  >
                    {tag}
                  </motion.li>
                ))}
                {extraChips > 0 && (
                  <li className="rounded-full border border-white/15 px-2.5 py-1 text-[11px] font-medium text-inverse-foreground/60">
                    +{extraChips} more
                  </li>
                )}
              </ul>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between gap-4">
          {hasProfile ? (
            <button
              type="button"
              onClick={() => onViewInfo(member.id)}
              aria-haspopup="dialog"
              className="group/btn inline-flex items-center gap-3 rounded-full bg-inverse-foreground py-1.5 pr-5 pl-1.5 text-sm font-semibold text-inverse shadow-lg transition-transform duration-300 hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-accent-light focus-visible:ring-offset-2 focus-visible:ring-offset-inverse focus-visible:outline-none"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-inverse-foreground transition-transform duration-300 group-hover/btn:-rotate-45">
                <IconArrowRight className="h-4 w-4" />
              </span>
              View full profile
            </button>
          ) : (
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm font-semibold text-accent-light"
            >
              Get in touch <IconArrowRight className="h-4 w-4" />
            </a>
          )}

          <span
            className={`hidden items-center gap-2 text-xs text-inverse-foreground/50 transition-opacity duration-500 lg:inline-flex ${
              active ? 'opacity-0' : 'opacity-100'
            }`}
            aria-hidden="true"
          >
            Hover to explore
            <IconArrowRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </div>
    </motion.article>
  )
}

/* ------------------------------------------------------------------ */

export default function Team() {
  const reduced = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(0)
  const [activeProfileId, setActiveProfileId] = useState<string | null>(null)
  const activeMember = teamMembers.find((member) => member.id === activeProfileId)
  const activeProfile = activeProfileId ? memberProfiles[activeProfileId] : null

  return (
    <section
      id="team"
      className="relative overflow-hidden border-t border-border bg-elevated"
      aria-labelledby="team-heading"
    >
      <div
        className="absolute inset-0 grid-pattern [mask-image:radial-gradient(ellipse_70%_50%_at_50%_0%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-40 -left-40 h-[480px] w-[480px] rounded-full bg-glow blur-3xl"
        aria-hidden="true"
      />

      <div className="container-narrow relative section-padding">
        <EditorialHeader
          index="05"
          label="Team"
          id="team-heading"
          title="Two leads."
          highlight="One clear studio."
          description="One person for development, one for research. You always talk to the person doing the work."
          aside={
            <span className="type-label hidden text-[11px] sm:inline">
              {teamMembers.length} leads · research + development
            </span>
          }
        />

        <div className="mt-12 flex flex-col gap-5 sm:mt-14 lg:flex-row lg:gap-6">
          {teamMembers.map((member, index) => (
            <MemberCard
              key={member.id}
              member={member}
              index={index}
              active={activeIndex === index}
              onActivate={() => setActiveIndex(index)}
              onViewInfo={setActiveProfileId}
            />
          ))}
        </div>

        {/* routing strip */}
        <motion.div
          className="relative mt-6 flex flex-col gap-4 overflow-hidden rounded-2xl border border-border/80 bg-surface/80 p-5 shadow-[0_18px_40px_-28px_rgba(20,20,20,0.35)] backdrop-blur sm:flex-row sm:items-center sm:justify-between sm:p-6"
          initial={reduced ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease, delay: 0.2 }}
        >
          <span
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent"
            aria-hidden="true"
          />
          <div>
            <p className="text-lg font-semibold tracking-tight text-foreground sm:text-xl">
              One message. We route it to the right person.
            </p>
            <p className="mt-1 text-sm text-muted">
              Research support, development work, or both — just tell us what you need.
            </p>
          </div>
          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-inverse-foreground shadow-md shadow-accent/20 transition-colors hover:bg-accent-light"
          >
            Get in touch
            <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>
      </div>

      {activeMember && activeProfile && (
        <MemberInfoModal
          name={activeMember.name}
          image={activeMember.image}
          profile={activeProfile}
          onClose={() => setActiveProfileId(null)}
        />
      )}
    </section>
  )
}
