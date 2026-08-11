import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { navLinks } from '../data/content'
import { IconMenu, IconClose } from './Icons'
import AnimatedButton from './AnimatedButton'
import Logo from './Logo'
import { revealOnNavClick } from '../utils/revealOnNavClick'
import { cn } from '../lib/utils'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeHash, setActiveHash] = useState('#home')

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16)

      const offset = 140
      let current = '#home'

      for (const link of navLinks) {
        const id = link.href.slice(1)
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= offset) {
          current = link.href
        }
      }

      setActiveHash(current)
    }

    const onHashChange = () => {
      if (window.location.hash) setActiveHash(window.location.hash)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('hashchange', onHashChange)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  const handleNavClick = (href: string) => {
    setActiveHash(href)
    revealOnNavClick()
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <nav
        className={cn(
          'container-narrow flex items-center justify-between gap-3 rounded-2xl border px-3 py-2.5 transition-all duration-500 sm:px-5 sm:py-3',
          isScrolled
            ? 'border-border/80 bg-elevated/92 shadow-lg shadow-foreground/5 backdrop-blur-xl'
            : 'border-border/50 bg-elevated/55 backdrop-blur-lg',
        )}
        aria-label="Main navigation"
      >
        {/* Logo */}
        <a
          href="#home"
          className="group flex shrink-0 items-center"
          onClick={() => {
            closeMenu()
            handleNavClick('#home')
          }}
        >
          <Logo variant="navbar" />
        </a>

        {/* Desktop links */}
        <ul className="hidden flex-1 items-center justify-center gap-0.5 lg:flex">
          {navLinks.map((link) => {
            const isActive = activeHash === link.href
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={cn(
                    'relative rounded-full px-3.5 py-2 text-sm font-medium transition-all duration-300',
                    isActive
                      ? 'text-foreground'
                      : 'text-muted hover:text-foreground',
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      className="absolute inset-0 rounded-full border border-border/80 bg-surface shadow-sm"
                      transition={{
                        type: 'spring',
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              </li>
            )
          })}
        </ul>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <AnimatedButton
            as="a"
            href="#contact"
            variant="primary"
            size="sm"
            className="hidden lg:inline-flex"
          >
            Start a Project
          </AnimatedButton>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border bg-elevated-2 text-foreground transition-colors hover:border-accent/30 hover:bg-accent-muted/40 lg:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? <IconClose className="h-5 w-5" /> : <IconMenu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.button
              type="button"
              aria-label="Close menu overlay"
              className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMenu}
            />

            <motion.div
              id="mobile-menu"
              className="fixed inset-x-4 top-[76px] z-50 overflow-hidden rounded-2xl border border-border bg-elevated/95 shadow-2xl backdrop-blur-xl lg:hidden sm:inset-x-6"
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 32 }}
            >
              <div className="flex items-center justify-between border-b border-border px-5 py-3.5">
                <span className="text-xs font-semibold tracking-widest text-muted uppercase">
                  Menu
                </span>
              </div>

              <ul className="max-h-[calc(100vh-12rem)] overflow-y-auto p-3">
                {navLinks.map((link, index) => {
                  const isActive = activeHash === link.href
                  return (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: -12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.04 }}
                    >
                      <a
                        href={link.href}
                        onClick={() => {
                          closeMenu()
                          handleNavClick(link.href)
                        }}
                        className={cn(
                          'mb-1 flex items-center justify-between rounded-xl px-4 py-3.5 transition-colors',
                          isActive
                            ? 'bg-accent-muted/60 text-foreground'
                            : 'text-foreground/80 hover:bg-elevated-2',
                        )}
                      >
                        <span className="font-medium">{link.label}</span>
                        <span
                          className={cn(
                            'text-xs font-medium',
                            isActive ? 'text-accent' : 'text-muted',
                          )}
                        >
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </a>
                    </motion.li>
                  )
                })}
              </ul>

              <div className="border-t border-border p-4">
                <AnimatedButton
                  as="a"
                  href="#contact"
                  variant="primary"
                  size="md"
                  className="w-full"
                  onClick={closeMenu}
                >
                  Start a Project
                </AnimatedButton>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
