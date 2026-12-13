import { motion } from 'framer-motion'
import { ArrowUpRight, Check, ChevronLeft, ChevronRight, ExternalLink, Github, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { Project } from '@/data/projects'
import { useLockBody } from '@/hooks/useLockBody'
import { ProjectArt } from '../art/ProjectArt'

interface Props {
  project: Project
  index: number
  total: number
  onClose: () => void
  onNavigate: (dir: 1 | -1) => void
}

export function ProjectModal({ project, index, total, onClose, onNavigate }: Props) {
  const dialog = useRef<HTMLDivElement>(null)
  const closeBtn = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  useLockBody(true)

  useEffect(() => {
    opener.current = document.activeElement as HTMLElement
    closeBtn.current?.focus()
    return () => opener.current?.focus?.()
  }, [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowRight') onNavigate(1)
      else if (e.key === 'ArrowLeft') onNavigate(-1)
      else if (e.key === 'Tab' && dialog.current) {
        const f = dialog.current.querySelectorAll<HTMLElement>('a[href],button:not([disabled])')
        if (!f.length) return
        const first = f[0]
        const last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) (e.preventDefault(), last.focus())
        else if (!e.shiftKey && document.activeElement === last) (e.preventDefault(), first.focus())
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, onNavigate])

  const hasLinks = Boolean(project.github || project.demo)

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[75] flex items-center justify-center bg-bg/80 p-3 backdrop-blur-xl sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        ref={dialog}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        key={project.slug}
        className="glass relative flex max-h-[92svh] w-full max-w-5xl flex-col overflow-hidden rounded-[2rem] shadow-2xl md:flex-row"
        initial={{ opacity: 0, y: 40, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 30, scale: 0.98 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative grid shrink-0 place-items-center bg-gradient-to-br from-blue/25 via-violet/20 to-cyan/15 md:w-[44%]">
          <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
          <ProjectArt art={project.art} className="relative aspect-[400/260] w-full [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)] md:[mask-image:linear-gradient(to_bottom,transparent,#000_10%,#000_90%,transparent)]" />
        </div>

        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto p-6 sm:p-8 md:p-10">
          <div className="flex items-start justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              {project.category} · {String(index + 1).padStart(2, '0')}/{String(total).padStart(2, '0')}
            </p>
            <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close project details" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line/15 transition hover:border-accent/60 hover:text-accent">
              <X size={18} />
            </button>
          </div>

          <h3 id="project-modal-title" className="mt-4 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {project.title}
          </h3>
          {project.subtitle && <p className="mt-1 font-display text-lg font-medium text-muted">{project.subtitle}</p>}
          {project.status && (
            <p className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1.5 text-sm font-medium text-accent">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" aria-hidden /> {project.status}
            </p>
          )}

          <p className="mt-5 text-base leading-relaxed text-muted">{project.description}</p>

          <h4 className="mt-7 font-mono text-xs uppercase tracking-[0.2em] text-fg/70">Highlights</h4>
          <ul className="mt-3 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm sm:text-base">
                <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-accent/15 text-accent">
                  <Check size={12} strokeWidth={3} aria-hidden />
                </span>
                {h}
              </li>
            ))}
          </ul>

          {project.tech.length > 0 && (
            <>
              <h4 className="mt-7 font-mono text-xs uppercase tracking-[0.2em] text-fg/70">{project.techLabel}</h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <li key={t} className="tag">
                    {t}
                  </li>
                ))}
              </ul>
            </>
          )}

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {project.github && (
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Github size={16} aria-hidden /> GitHub <ArrowUpRight size={14} aria-hidden />
              </a>
            )}
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <ExternalLink size={16} aria-hidden /> Live Demo
              </a>
            )}
            {!hasLinks && <p className="text-sm text-muted">Repository &amp; demo links will be added soon.</p>}
          </div>

          <div className="mt-10 flex items-center justify-between gap-3 border-t border-line/10 pt-6">
            <button type="button" onClick={() => onNavigate(-1)} className="btn btn-ghost !px-4 !py-2.5">
              <ChevronLeft size={16} aria-hidden /> Previous
            </button>
            <button type="button" onClick={() => onNavigate(1)} className="btn btn-ghost !px-4 !py-2.5">
              Next <ChevronRight size={16} aria-hidden />
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body,
  )
}
