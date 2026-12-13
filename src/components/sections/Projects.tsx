import { AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Star } from 'lucide-react'
import { useState } from 'react'
import { projects, type Project } from '@/data/projects'
import { cn } from '@/lib/cn'
import { ProjectArt } from '../art/ProjectArt'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { Tilt } from '../ui/Tilt'
import { ProjectModal } from './ProjectModal'

function Tags({ project, max = 6 }: { project: Project; max?: number }) {
  if (project.status && project.tech.length === 0)
    return (
      <span className="inline-flex items-center gap-2 rounded-full border border-cyan/40 bg-cyan/10 px-3 py-1.5 text-[13px] font-medium text-accent">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-cyan" aria-hidden /> {project.status}
      </span>
    )
  return (
    <>
      {project.tech.slice(0, max).map((t) => (
        <span key={t} className="tag !py-1 !text-xs">
          {t}
        </span>
      ))}
    </>
  )
}

function ProjectCard({ project, index, onOpen }: { project: Project; index: number; onOpen: () => void }) {
  const featured = project.featured
  return (
    <Reveal delay={(index % 4) * 0.07} className={cn('h-full', featured && 'md:col-span-2 lg:col-span-4')}>
      <Tilt className="h-full">
        <button
          type="button"
          onClick={onOpen}
          aria-label={`Open details for ${project.title}`}
          className={cn(
            'spot card group flex h-full w-full overflow-hidden text-left transition-colors duration-500 hover:border-accent/50',
            featured ? (index % 2 === 0 ? 'flex-col md:flex-row' : 'flex-col md:flex-row-reverse') : 'flex-col',
          )}
        >
          <div className={cn('relative overflow-hidden', featured ? 'aspect-[16/10] md:aspect-auto md:w-[55%]' : 'aspect-[16/10]')}>
            <ProjectArt art={project.art} className="h-full w-full transition-transform duration-700 group-hover:scale-105" />
            {featured && (
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-blue to-violet px-3 py-1.5 font-mono text-[11px] font-medium uppercase tracking-wider text-white">
                <Star size={12} aria-hidden /> Featured
              </span>
            )}
          </div>
          <div className={cn('flex flex-1 flex-col p-6 md:p-7', featured && 'md:justify-center md:p-10')}>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">{project.category}</p>
            <h3 className={cn('mt-3 font-extrabold leading-tight tracking-tight', featured ? 'text-3xl md:text-4xl' : 'text-xl md:text-2xl')}>{project.title}</h3>
            {project.subtitle && <p className="mt-1 font-display text-base font-medium text-muted">{project.subtitle}</p>}
            <p className={cn('mt-4 text-sm leading-relaxed text-muted', featured ? 'md:text-base' : 'line-clamp-3')}>{project.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              <Tags project={project} />
            </div>
            <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-fg">
              View details
              <span className="grid h-8 w-8 place-items-center rounded-full bg-line/10 transition duration-300 group-hover:rotate-45 group-hover:bg-accent group-hover:text-bg">
                <ArrowUpRight size={15} aria-hidden />
              </span>
            </span>
          </div>
        </button>
      </Tilt>
    </Reveal>
  )
}

export function Projects() {
  const [active, setActive] = useState<number | null>(null)
  return (
    <Section
      id="projects"
      index="03"
      eyebrow="Featured Projects"
      title={
        <>
          Things I've <span className="text-gradient">designed &amp; built.</span>
        </>
      }
      description="From data dashboards to AI agents and learning platforms — open any card for the full story, tech stack and highlights."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
        {projects.map((p, i) => (
          <ProjectCard key={p.slug} project={p} index={i} onOpen={() => setActive(i)} />
        ))}
      </div>
      <AnimatePresence>
        {active !== null && (
          <ProjectModal
            key="modal"
            project={projects[active]}
            index={active}
            total={projects.length}
            onClose={() => setActive(null)}
            onNavigate={(dir) => setActive((a) => (a === null ? a : (a + dir + projects.length) % projects.length))}
          />
        )}
      </AnimatePresence>
    </Section>
  )
}
