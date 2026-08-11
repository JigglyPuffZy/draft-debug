import { navLinks } from '../data/content'
import Logo from './Logo'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      className="border-t border-white/10 bg-inverse"
      role="contentinfo"
    >
      <div className="container-narrow section-padding !py-12">
        <div className="grid section-grid sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <a href="#home" className="inline-flex rounded-lg bg-elevated px-3 py-2">
              <Logo variant="footer" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-inverse-foreground/60">
              Research support and software development.
            </p>
          </div>

          <div>
            <p className="text-xs font-medium tracking-wide text-inverse-foreground/50 uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-inverse-foreground/70 transition-colors hover:text-inverse-foreground"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-medium tracking-wide text-inverse-foreground/50 uppercase">
              Services
            </p>
            <ul className="mt-4 space-y-2 text-sm text-inverse-foreground/70">
              <li>Research Support</li>
              <li>Web Development</li>
              <li>Mobile Development</li>
              <li>UI/UX Design</li>
              <li>Custom Solutions</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-inverse-foreground/40">
            &copy; {currentYear} dNd
          </p>
        </div>
      </div>
    </footer>
  )
}
