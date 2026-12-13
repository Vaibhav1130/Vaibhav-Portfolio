import { AnimatePresence, motion } from 'framer-motion'
import { CornerDownLeft, Download, Hash, Mail, Moon, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import { allSections, profile } from '@/data/profile'
import type { Theme } from '@/hooks/useTheme'
import { useLockBody } from '@/hooks/useLockBody'
import { cn } from '@/lib/cn'

interface Props {
  open: boolean
  onClose: () => void
  theme: Theme
  onToggleTheme: () => void
}

interface Item {
  id: string
  label: string
  hint: string
  icon: typeof Hash
  run: () => void
}

export function CommandPalette({ open, onClose, theme, onToggleTheme }: Props) {
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const returnFocus = useRef<HTMLElement | null>(null)
  useLockBody(open)

  const items: Item[] = useMemo(
    () => [
      ...allSections.map((s) => ({
        id: s.id,
        label: s.label,
        hint: 'Go to section',
        icon: Hash,
        run: () => document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' }),
      })),
      {
        id: 'resume',
        label: 'Download resume',
        hint: 'PDF',
        icon: Download,
        run: () => {
          const a = document.createElement('a')
          a.href = profile.resumeUrl
          a.download = ''
          a.click()
        },
      },
      { id: 'email', label: 'Send an email', hint: profile.email, icon: Mail, run: () => (window.location.href = `mailto:${profile.email}`) },
      { id: 'theme', label: `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`, hint: 'Appearance', icon: Moon, run: onToggleTheme },
    ],
    [theme, onToggleTheme],
  )

  const results = items.filter((i) => i.label.toLowerCase().includes(query.trim().toLowerCase()))

  useEffect(() => {
    if (open) {
      returnFocus.current = document.activeElement as HTMLElement
      setQuery('')
      setCursor(0)
      setTimeout(() => inputRef.current?.focus(), 30)
    } else returnFocus.current?.focus?.()
  }, [open])

  useEffect(() => setCursor(0), [query])

  const choose = (item?: Item) => {
    if (!item) return
    onClose()
    setTimeout(item.run, 120)
  }

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') onClose()
    else if (e.key === 'ArrowDown') (e.preventDefault(), setCursor((c) => Math.min(c + 1, results.length - 1)))
    else if (e.key === 'ArrowUp') (e.preventDefault(), setCursor((c) => Math.max(c - 1, 0)))
    else if (e.key === 'Enter') (e.preventDefault(), choose(results[cursor]))
    else if (e.key === 'Tab') (e.preventDefault(), inputRef.current?.focus())
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-bg/70 px-4 pt-[14vh] backdrop-blur-md"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Quick navigation"
            onKeyDown={onKey}
            className="glass w-full max-w-lg overflow-hidden rounded-3xl shadow-2xl"
            initial={{ y: -16, scale: 0.97, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: -10, scale: 0.98, opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center gap-3 border-b border-line/10 px-5 py-4">
              <Search size={18} className="text-muted" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Jump to a section or action…"
                aria-label="Search sections and actions"
                role="combobox"
                aria-expanded="true"
                aria-controls="palette-list"
                aria-activedescendant={results[cursor] ? `pal-${results[cursor].id}` : undefined}
                className="w-full bg-transparent text-base outline-none placeholder:text-muted"
              />
              <kbd className="rounded-md border border-line/15 px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto p-2">
              {results.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted">Nothing matches “{query}”.</li>}
              {results.map((item, i) => (
                <li
                  key={item.id}
                  id={`pal-${item.id}`}
                  role="option"
                  aria-selected={i === cursor}
                  onMouseEnter={() => setCursor(i)}
                  onClick={() => choose(item)}
                  className={cn('flex cursor-pointer items-center gap-3 rounded-2xl px-4 py-3 text-sm transition-colors', i === cursor ? 'bg-line/10' : '')}
                >
                  <item.icon size={16} className="text-accent" aria-hidden />
                  <span className="font-medium">{item.label}</span>
                  <span className="ml-auto truncate text-xs text-muted">{item.hint}</span>
                  {i === cursor && <CornerDownLeft size={14} className="text-muted" aria-hidden />}
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
