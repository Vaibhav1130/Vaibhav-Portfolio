import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Command, Menu, X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { allSections, navItems, profile } from '@/data/profile'
import { useActiveSection } from '@/hooks/useActiveSection'
import { useLockBody } from '@/hooks/useLockBody'
import type { Theme } from '@/hooks/useTheme'
import { cn } from '@/lib/cn'
import { Logo } from '../ui/Logo'
import { ThemeToggle } from './ThemeToggle'

interface Props {
  theme: Theme
  onToggleTheme: () => void
  onOpenPalette: () => void
}

const ids = allSections.map((s) => s.id)

export function Navbar({ theme, onToggleTheme, onOpenPalette }: Props) {
  const active = useActiveSection(ids)
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const closeRef = useRef<HTMLButtonElement>(null)
  useLockBody(open)

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    if (!open) return
    closeRef.current?.focus()
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', esc)
    return () => window.removeEventListener('keydown', esc)
  }, [open])

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
        <nav
          aria-label="Primary"
          className={cn(
            'mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full px-3 py-2 pl-4 transition-all duration-500',
            scrolled ? 'glass shadow-[0_8px_40px_-12px_rgb(0_0_0/0.5)]' : 'border border-transparent',
          )}
        >
          <a href="#home" className="flex items-center gap-3" aria-label="Vaibhav Mahale — back to top">
            <Logo />
            <span className="hidden font-display text-sm font-bold tracking-tight sm:block">{profile.shortName}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={active === item.id ? 'true' : undefined}
                  className={cn(
                    'relative rounded-full px-4 py-2 text-sm font-medium transition-colors',
                    active === item.id ? 'text-fg' : 'text-muted hover:text-fg',
                  )}
                >
                  {active === item.id && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-line/10"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenPalette}
              className="glass hidden items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-muted transition hover:text-fg lg:flex"
              aria-label="Open quick navigation (Ctrl or Command + K)"
            >
              <Command size={14} aria-hidden /> K
            </button>
            <ThemeToggle theme={theme} onToggle={onToggleTheme} />
            <a href="#contact" className="btn btn-primary hidden !px-5 !py-2.5 sm:inline-flex">
              Let’s talk <ArrowUpRight size={16} aria-hidden />
            </a>
            <button
              type="button"
              className="glass grid h-10 w-10 place-items-center rounded-full lg:hidden"
              aria-label="Open menu"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu size={18} />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            className="fixed inset-0 z-[60] flex flex-col bg-bg/95 px-6 pb-8 pt-5 backdrop-blur-2xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button ref={closeRef} type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="glass grid h-10 w-10 place-items-center rounded-full">
                <X size={18} />
              </button>
            </div>
            <ul className="mt-8 flex flex-1 flex-col justify-center gap-1 overflow-y-auto">
              {allSections.map((s, i) => (
                <motion.li key={s.id} initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 * i, duration: 0.4 }}>
                  <a
                    href={`#${s.id}`}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 py-2 font-display text-3xl font-bold tracking-tight sm:text-4xl"
                  >
                    <span className="font-mono text-xs text-accent">{String(i).padStart(2, '0')}</span>
                    {s.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <a href={`mailto:${profile.email}`} className="mt-4 font-mono text-sm text-muted">
              {profile.email}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
