import { navLinks } from '../data/content'
import { contactPeople } from '../data/contact'
import {
  IconArrowRight,
  IconArrowUp,
  IconMail,
  IconWhatsApp,
  serviceIcons,
} from './Icons'
import Logo from './Logo'

const serviceLinks = [
  { label: 'Research Support', href: '#services' },
  { label: 'Web Development', href: '#services' },
  { label: 'Mobile Development', href: '#services' },
  { label: 'UI/UX Design', href: '#services' },
  { label: 'Custom Solutions', href: '#services' },
]

const exploreLinks = navLinks.filter((link) => link.href !== '#home')

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-inverse" role="contentinfo">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_0%,rgba(42,122,92,0.14),transparent_42%),radial-gradient(circle_at_85%_100%,rgba(30,92,69,0.1),transparent_38%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-light/40 to-transparent"
        aria-hidden="true"
      />

      <div className="container-narrow relative section-padding !pb-8 !pt-12 sm:!pb-10 sm:!pt-14">
        <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/[0.04] p-6 shadow-2xl shadow-black/20 sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-xl">
              <p className="type-eyebrow text-accent-light">Start a project</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-inverse-foreground sm:text-3xl">
                Ready to draft and debug your next idea?
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-inverse-foreground/65 sm:text-base">
                Tell us what you need — research support, a new build, or both. We reply with a
                clear next step.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
              <a
                href="#contact"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-inverse-foreground shadow-lg shadow-accent/20 transition-all hover:bg-accent-light"
              >
                Get in touch
                <IconArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>
              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-inverse-foreground transition-all hover:border-accent-light/30 hover:bg-white/[0.08]"
              >
                View our work
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 grid gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="inline-flex rounded-xl border border-white/10 bg-white/[0.05] px-3 py-2 transition-colors hover:border-accent-light/25 hover:bg-white/[0.08]"
            >
              <Logo variant="footer" />
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-inverse-foreground/65">
              A small studio for research support and software development. Papers, websites, and
              apps — done with care.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-inverse-foreground/75">
                <serviceIcons.research className="h-3.5 w-3.5 text-accent-light" />
                Research
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-inverse-foreground/75">
                <serviceIcons.web className="h-3.5 w-3.5 text-accent-light" />
                Development
              </span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5">
            <div>
              <p className="type-eyebrow text-inverse-foreground/45">Explore</p>
              <ul className="mt-4 space-y-1">
                {exploreLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 rounded-lg py-1.5 text-sm text-inverse-foreground/70 transition-colors hover:text-inverse-foreground"
                    >
                      <span className="h-px w-0 bg-accent-light transition-all group-hover:w-3" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="type-eyebrow text-inverse-foreground/45">Services</p>
              <ul className="mt-4 space-y-1">
                {serviceLinks.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="group inline-flex items-center gap-2 rounded-lg py-1.5 text-sm text-inverse-foreground/70 transition-colors hover:text-inverse-foreground"
                    >
                      <span className="h-px w-0 bg-accent-light transition-all group-hover:w-3" />
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-3">
            <p className="type-eyebrow text-inverse-foreground/45">Direct contact</p>
            <ul className="mt-4 space-y-3">
              {contactPeople.map((person) => (
                <li
                  key={person.id}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition-colors hover:border-accent-light/20 hover:bg-white/[0.06]"
                >
                  <p className="text-sm font-semibold text-inverse-foreground">{person.shortName}</p>
                  <p className="mt-0.5 text-xs text-inverse-foreground/55">{person.role}</p>

                  <div className="mt-3 flex flex-col gap-2">
                    <a
                      href={person.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-inverse-foreground/75 transition-colors hover:text-[#25D366]"
                    >
                      <IconWhatsApp className="h-4 w-4 shrink-0 text-[#25D366]" />
                      {person.phone}
                    </a>
                    <a
                      href={`mailto:${person.email}`}
                      className="inline-flex items-center gap-2 text-sm text-inverse-foreground/75 transition-colors hover:text-accent-light"
                    >
                      <IconMail className="h-4 w-4 shrink-0 text-accent-light/80" />
                      <span className="truncate">{person.email}</span>
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:pt-8">
          <p className="text-xs text-inverse-foreground/45">
            &copy; {currentYear} dNd (Draft&amp;Debug). All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="text-xs font-medium text-inverse-foreground/55 transition-colors hover:text-accent-light"
            >
              Contact
            </a>
            <a
              href="#faq"
              className="text-xs font-medium text-inverse-foreground/55 transition-colors hover:text-accent-light"
            >
              FAQ
            </a>
            <a
              href="#home"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-inverse-foreground/70 transition-all hover:border-accent-light/25 hover:text-inverse-foreground"
            >
              <IconArrowUp className="h-3.5 w-3.5" />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
