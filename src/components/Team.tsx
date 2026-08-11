import { useState } from 'react'
import { motion } from 'framer-motion'
import { teamMembers } from '../data/content'
import { memberProfiles } from '../data/memberProfiles'
import MemberInfoModal from './MemberInfoModal'
import { IconArrowRight, IconCheck, IconCode, serviceIcons } from './Icons'
import SectionHeader from './SectionHeader'

const memberIcons = [IconCode, serviceIcons.research] as const

const memberMeta = [
  {
    label: 'Development lead',
    summary:
      'Leads code, websites, and apps from first build through debugging and delivery.',
    serviceHref: '#services',
    serviceLabel: 'View information',
    ctaVariant: 'primary' as const,
    skillsLabel: 'Tech stack',
  },
  {
    label: 'Research lead',
    summary:
      'Leads research support from consultation and editing through formatting and documentation.',
    serviceHref: '#services',
    serviceLabel: 'View information',
    ctaVariant: 'primary' as const,
    skillsLabel: 'Research support',
    skills: [
      'Paper editing',
      'Methodology review',
      'Citation & formatting',
      'Technical documentation',
    ],
  },
] as const

function getInitials(name: string): string {
  return name
    .split(' ')
    .filter((part) => part.length > 1 && !['D.', 'P.'].includes(part))
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
}

function MemberPhoto({
  member,
}: {
  member: (typeof teamMembers)[number]
}) {
  const [imageFailed, setImageFailed] = useState(false)
  const showPhoto = Boolean(member.image) && !imageFailed

  return (
    <div className="relative aspect-[5/6] w-full overflow-hidden bg-elevated-2 sm:aspect-[4/5]">
      {showPhoto ? (
        <img
          src={member.image}
          alt={`Portrait of ${member.name}`}
          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
          loading="lazy"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#163d30] via-accent to-accent-light">
          <span className="text-5xl font-semibold tracking-tight text-white/95 sm:text-6xl">
            {getInitials(member.name)}
          </span>
        </div>
      )}

      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0f1f19]/80 via-[#0f1f19]/20 to-transparent"
        aria-hidden="true"
      />
    </div>
  )
}

function SkillTag({ children }: { children: string }) {
  return (
    <li className="rounded-lg border border-accent/15 bg-accent-muted/40 px-2.5 py-1.5 text-[11px] font-medium text-accent">
      {children}
    </li>
  )
}

function TeamMemberCard({
  member,
  index,
  onViewInfo,
}: {
  member: (typeof teamMembers)[number]
  index: number
  onViewInfo?: (memberId: string) => void
}) {
  const Icon = memberIcons[index]
  const meta = memberMeta[index]
  const skillTags =
    member.technologies.length > 0
      ? member.technologies
      : 'skills' in meta
        ? meta.skills
        : []
  const profile = memberProfiles[member.id]
  const ctaClassName = `group/link inline-flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-medium transition-all ${
    meta.ctaVariant === 'primary'
      ? 'bg-accent text-inverse-foreground shadow-sm hover:bg-accent-light hover:shadow-md'
      : 'border border-border bg-white text-foreground hover:border-accent/30 hover:text-accent'
  }`

  return (
    <motion.article
      className="group flex h-full min-w-0 flex-col overflow-hidden rounded-3xl border border-border bg-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/20 hover:shadow-xl hover:shadow-accent/8"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="relative shrink-0">
        <MemberPhoto member={member} />

        <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] text-white uppercase backdrop-blur-md">
            <Icon className="h-3.5 w-3.5 text-accent-light" />
            {meta.label}
          </span>
          <h3 className="mt-2.5 text-base font-semibold leading-snug tracking-tight text-white sm:text-lg md:text-xl">
            {member.name}
          </h3>
          <p className="mt-1 text-sm font-medium text-accent-light">{member.role}</p>
          <p className="mt-0.5 text-xs text-white/70">{member.title}</p>
        </div>
      </div>

      <div className="relative flex min-h-0 flex-1 flex-col bg-gradient-to-b from-white via-white to-elevated/40 p-4 sm:p-5">
        <div
          className="pointer-events-none absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-accent/35 to-transparent"
          aria-hidden="true"
        />

        <div className="relative overflow-hidden rounded-2xl border border-accent/12 bg-gradient-to-br from-accent-muted/55 via-white to-white p-3.5 sm:p-4">
          <div
            className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full bg-accent/8 blur-2xl"
            aria-hidden="true"
          />
          <p className="relative text-sm leading-relaxed text-foreground/90">{meta.summary}</p>
          <blockquote className="relative mt-3 rounded-xl border border-accent/10 bg-white/70 px-3.5 py-3 backdrop-blur-sm">
            <p className="text-sm leading-relaxed text-foreground/88">
              <span className="font-serif text-lg leading-none text-accent">&ldquo;</span>
              <span className="italic">{member.quote}</span>
              <span className="font-serif text-lg leading-none text-accent">&rdquo;</span>
            </p>
          </blockquote>
        </div>

        <div className="mt-3 rounded-2xl border border-border bg-white p-3.5 shadow-sm sm:p-4">
          <div className="flex items-center gap-3">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-accent/15 bg-accent-muted/50 text-accent">
              <Icon className="h-4 w-4" />
            </span>
            <div>
              <p className="text-sm font-semibold text-foreground">Focus areas</p>
              <p className="text-xs text-muted">What this lead owns day to day</p>
            </div>
          </div>

          <ul className="mt-3 grid gap-2">
            {member.focus.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2.5 rounded-xl border border-border/70 bg-elevated/50 px-3 py-2 transition-colors group-hover:border-accent/15"
              >
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-accent/10">
                  <IconCheck className="h-3 w-3 text-accent" />
                </span>
                <span className="text-xs font-medium leading-snug text-foreground/88">
                  {item}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-3 rounded-2xl border border-border bg-white p-3.5 shadow-sm sm:p-4">
          <p className="text-sm font-semibold text-foreground">{meta.skillsLabel}</p>
          <p className="mt-1 text-xs text-muted">
            {member.technologies.length > 0
              ? 'Tools and frameworks used on client projects'
              : 'Core support areas for academic and research work'}
          </p>
          <ul className="mt-2.5 flex flex-wrap gap-1.5">
            {skillTags.map((tag) => (
              <SkillTag key={tag}>{tag}</SkillTag>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-4">
          {profile && onViewInfo ? (
            <button type="button" onClick={() => onViewInfo(member.id)} className={ctaClassName}>
              {meta.serviceLabel}
              <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
            </button>
          ) : (
            <a href={meta.serviceHref} className={ctaClassName}>
              {meta.serviceLabel}
              <IconArrowRight className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

export default function Team() {
  const [activeProfileId, setActiveProfileId] = useState<string | null>(null)
  const activeMember = teamMembers.find((member) => member.id === activeProfileId)
  const activeProfile = activeProfileId ? memberProfiles[activeProfileId] : null

  return (
    <section
      id="team"
      className="relative overflow-hidden border-t border-border bg-white"
      aria-labelledby="team-heading"
    >
      <div className="absolute inset-0 grid-pattern opacity-20" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-accent-muted/30 to-transparent"
        aria-hidden="true"
      />

      <div className="container-narrow relative section-padding">
        <SectionHeader
          id="team-heading"
          label="Team"
          title="Meet the people behind dNd"
          description="A focused two-person studio for research support and software development. Clear roles, direct communication, and work you can trust."
        />

        <div className="section-content">
          <div className="grid items-stretch gap-5 md:grid-cols-2 md:gap-6">
            {teamMembers.map((member, index) => (
              <TeamMemberCard
                key={member.id}
                member={member}
                index={index}
                onViewInfo={setActiveProfileId}
              />
            ))}
          </div>

          <motion.div
            className="relative mt-8 overflow-hidden rounded-3xl border border-accent/15 bg-gradient-to-br from-accent-muted/50 via-white to-elevated px-6 py-7 sm:mt-10 sm:px-10 sm:py-9"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="pointer-events-none absolute -top-16 right-0 h-40 w-40 rounded-full bg-accent/10 blur-3xl" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="type-eyebrow text-accent">Start here</p>
                <p className="mt-2 text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                  One message. We route it to the right person.
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  Tell us whether you need research support, development work, or both. We will
                  reply with a clear next step.
                </p>
              </div>

              <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href="#contact"
                  className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-medium text-inverse-foreground shadow-sm transition-all hover:bg-accent-light sm:w-auto"
                >
                  Get in touch
                  <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <a
                  href="#process"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3 text-sm font-medium text-foreground transition-all hover:border-accent/30 hover:text-accent sm:w-auto"
                >
                  See how we work
                </a>
              </div>
            </div>
          </motion.div>
        </div>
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
