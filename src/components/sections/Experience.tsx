import { motion, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { Briefcase, CalendarDays, Megaphone, PenTool } from 'lucide-react'
import { useRef } from 'react'
import { experience } from '@/data/experience'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const roleIcons = [PenTool, Briefcase, Megaphone]

export function Experience() {
  const ref = useRef<HTMLOListElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] })
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 })

  return (
    <Section
      id="experience"
      index="04"
      eyebrow="Experience"
      title={
        <>
          Where I've been <span className="text-gradient">learning by doing.</span>
        </>
      }
    >
      <ol ref={ref} className="relative mx-auto max-w-4xl">
        <span aria-hidden className="absolute bottom-0 left-[19px] top-0 w-px bg-line/15 md:left-1/2" />
        <motion.span
          aria-hidden
          style={{ scaleY: reduce ? 1 : fill }}
          className="absolute bottom-0 left-[19px] top-0 w-px origin-top bg-gradient-to-b from-cyan via-blue to-violet md:left-1/2"
        />
        {experience.map((e, i) => {
          const Icon = roleIcons[i] ?? Briefcase
          const left = i % 2 === 0
          return (
            <li key={e.role} className="relative pb-12 pl-14 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
              <span className="absolute left-0 top-1 z-10 grid h-10 w-10 place-items-center rounded-full border border-accent/50 bg-bg text-accent shadow-[0_0_30px_-4px_rgb(var(--cyan)/0.6)] md:left-1/2 md:-translate-x-1/2">
                <Icon size={17} aria-hidden />
              </span>
              <Reveal className={`${left ? 'md:col-start-1 md:text-right' : 'md:col-start-2'}`}>
                <article className="card spot p-6 transition duration-500 hover:-translate-y-1 hover:border-accent/40 md:p-7">
                  <div className={`flex flex-wrap items-center gap-2 ${left ? 'md:justify-end' : ''}`}>
                    <span className="rounded-full bg-gradient-to-r from-blue/30 to-violet/30 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent">{e.kind}</span>
                    {e.period && (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted">
                        <CalendarDays size={13} aria-hidden /> {e.period}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight md:text-2xl">{e.role}</h3>
                  <p className="mt-1 font-display text-lg font-semibold text-gradient">{e.org}</p>
                  {e.note && <p className="mt-1 text-sm text-muted">{e.note}</p>}
                  <p className="mt-4 text-sm leading-relaxed text-muted md:text-base">{e.description}</p>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
