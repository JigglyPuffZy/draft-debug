import { motion } from 'framer-motion'
import { contactPeople, studioEmails } from '../data/contact'
import {
  IconArrowRight,
  IconMail,
  IconMessage,
  IconWhatsApp,
  serviceIcons,
} from './Icons'
import SectionHeader from './SectionHeader'

const panelMotion = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-40px' },
  transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
}

const contactTips = [
  'Message us on WhatsApp for the fastest reply',
  'Include your project type, timeline, and goals',
  'Research → Jan Leianelle Mari P. dela Cruz · Development → Ralph Matthew D. Punzalan',
]

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-border bg-inverse"
      aria-labelledby="contact-heading"
    >
      <ContactBackground />

      <div className="container-narrow relative section-padding">
        <SectionHeader
          id="contact-heading"
          label="Contact"
          title="Start a project"
          description="Reach out directly on WhatsApp or email. We will follow up to discuss scope, timeline, and next steps."
          variant="inverse"
        />

        <div className="section-content grid gap-5 md:grid-cols-2">
          {contactPeople.map((person, index) => (
            <motion.article
              key={person.id}
              {...panelMotion}
              transition={{ ...panelMotion.transition, delay: index * 0.08 }}
              className="group overflow-hidden rounded-3xl border border-white/15 bg-white/[0.06] shadow-xl shadow-black/20 transition-all hover:border-accent-light/30 hover:bg-white/[0.08]"
            >
              <div className="border-b border-white/10 bg-gradient-to-r from-accent/20 via-accent/5 to-transparent px-6 py-6 sm:px-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold tracking-[0.14em] text-accent-light uppercase">
                      WhatsApp
                    </p>
                    <h3 className="mt-2 text-lg font-semibold leading-snug tracking-tight text-white sm:text-xl">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-white/90">{person.role}</p>
                  </div>
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-[#25D366]/15 text-[#25D366]">
                    <IconWhatsApp className="h-6 w-6" />
                  </span>
                </div>
              </div>

              <div className="space-y-5 px-6 py-6 sm:px-7">
                <p className="text-sm leading-relaxed text-inverse-foreground">{person.focus}</p>

                <div className="rounded-2xl border border-white/10 bg-[#1f1f1f] px-4 py-3.5">
                  <p className="text-xs font-semibold tracking-wide text-white/60 uppercase">
                    Mobile
                  </p>
                  <p className="mt-1 text-base font-medium text-white">{person.phone}</p>
                </div>

                <a
                  href={person.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/btn inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#25D366]/20 transition-all hover:bg-[#20bd5a] hover:shadow-xl sm:px-5"
                >
                  <IconWhatsApp className="h-4 w-4 shrink-0" />
                  <span className="text-center">
                    <span className="sm:hidden">Chat on WhatsApp</span>
                    <span className="hidden sm:inline">Message {person.name} on WhatsApp</span>
                  </span>
                  <IconArrowRight className="hidden h-4 w-4 shrink-0 transition-transform group-hover/btn:translate-x-0.5 sm:block" />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          {...panelMotion}
          transition={{ ...panelMotion.transition, delay: 0.16 }}
          className="section-content overflow-hidden rounded-3xl border border-accent/20 bg-gradient-to-br from-accent/10 via-[#1f1f1f] to-inverse p-[1px] shadow-2xl shadow-black/20"
        >
          <div className="rounded-[calc(1.5rem-1px)] bg-[#1f1f1f]">
            <div className="border-b border-white/10 bg-gradient-to-r from-accent/20 via-accent/5 to-transparent px-6 py-6 sm:px-8">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-accent/20 text-accent-light">
                  <IconMail className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs font-semibold tracking-[0.14em] text-accent-light uppercase">
                    Email us
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                    Send us an inquiry by email
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-inverse-foreground">
                    Prefer email? Reach either team member directly using the addresses below.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid gap-4 px-6 py-6 sm:px-8 sm:py-7 md:grid-cols-2">
              {studioEmails.map((entry) => (
                <a
                  key={entry.email}
                  href={`mailto:${entry.email}`}
                  className="group rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition-all hover:border-accent-light/30 hover:bg-white/[0.07]"
                >
                  <p className="text-sm font-semibold leading-snug text-white">
                    {entry.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold tracking-[0.12em] text-accent-light uppercase">
                    {entry.role}
                  </p>
                  <p className="mt-3 break-all text-sm font-medium text-white transition-colors group-hover:text-accent-light">
                    {entry.email}
                  </p>
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          {...panelMotion}
          transition={{ ...panelMotion.transition, delay: 0.24 }}
          className="section-content grid gap-6 md:grid-cols-2"
        >
          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <IconMessage className="h-4 w-4 text-accent-light" />
              <p className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
                What to include
              </p>
            </div>
            <ul className="mt-4 space-y-3">
              {contactTips.map((tip) => (
                <li key={tip} className="flex items-start gap-3 text-sm text-inverse-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-light" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-white/15 bg-white/[0.06] p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <serviceIcons.research className="h-4 w-4 text-accent-light" />
              <p className="text-xs font-semibold tracking-[0.14em] text-white uppercase">
                Who to contact
              </p>
            </div>
            <div className="mt-4 space-y-4">
              <div>
                <p className="text-sm font-semibold text-white">
                  Jan Leianelle Mari P. dela Cruz — Research Support
                </p>
                <p className="mt-1 text-sm text-inverse-foreground">
                  Papers, editing, formatting, methodology, and documentation
                </p>
              </div>
              <div>
                <p className="text-sm font-semibold text-white">
                  Ralph Matthew D. Punzalan — Development
                </p>
                <p className="mt-1 text-sm text-inverse-foreground">
                  Websites, mobile apps, UI/UX, and custom systems
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ContactBackground() {
  return (
    <>
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(60,184,130,0.14),transparent_55%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-accent/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 grid-pattern opacity-15"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-light/40 to-transparent"
        aria-hidden="true"
      />
    </>
  )
}
