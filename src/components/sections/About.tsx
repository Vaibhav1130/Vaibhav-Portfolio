import { animate, motion, useInView } from 'framer-motion'
import { BookOpen, MessageCircle, Palette, Puzzle, Users, Zap } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import cutout from '@/assets/vaibhav-cutout.webp'
import { aboutParagraphs, qualities } from '@/data/about'
import { achievements, certifications } from '@/data/achievements'
import { experience } from '@/data/experience'
import { profile } from '@/data/profile'
import { projects } from '@/data/projects'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { spotlight } from '@/lib/cn'

const icons = { palette: Palette, zap: Zap, puzzle: Puzzle, users: Users, message: MessageCircle, book: BookOpen }

function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    const c = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setN(Math.round(v)) })
    return () => c.stop()
  }, [inView, to])
  return <span ref={ref}>{n}</span>
}

const stats = [
  { value: projects.length, label: 'Projects' },
  { value: experience.length, label: 'Roles & Internships' },
  { value: certifications.length, label: 'Certifications' },
  { value: achievements.length, label: 'Hackathons & Events' },
]

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title={
        <>
          Curious by nature, <span className="text-gradient">creative by design.</span>
        </>
      }
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* portrait card */}
        <Reveal className="lg:col-span-5">
          <div className="relative mx-auto max-w-md">
            <div aria-hidden className="absolute -inset-[2px] grid place-items-center overflow-hidden rounded-[2rem] opacity-80">
              <div className="aspect-square w-[170%] animate-spin-slow" style={{ background: 'conic-gradient(from 0deg, rgb(var(--cyan)), rgb(var(--violet)), rgb(var(--blue)), rgb(var(--cyan)))' }} />
            </div>
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-line/10 bg-surface">
              <div aria-hidden className="absolute inset-0 bg-gradient-to-br from-blue/40 via-violet/30 to-cyan/20" />
              <div aria-hidden className="grid-lines absolute inset-0 opacity-60" />
              <img
                src={cutout}
                alt="Vaibhav Mahale smiling in a studio portrait"
                width={1400}
                height={1448}
                loading="lazy"
                decoding="async"
                className="absolute bottom-0 left-1/2 h-[96%] w-auto max-w-none -translate-x-1/2 object-contain object-bottom"
              />
              <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg/70 to-transparent" />
              <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-2">
                {['B.Tech · Computer Engineering', 'Yavatmal, Maharashtra'].map((t) => (
                  <span key={t} className="glass rounded-full px-3 py-1.5 font-mono text-[11px] text-fg">
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
            {aboutParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1} className="mt-8">
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {qualities.map((q) => {
                const Icon = icons[q.icon]
                return (
                  <li
                    key={q.label}
                    onPointerMove={spotlight}
                    className="spot card group flex items-center gap-3 px-4 py-3.5 transition duration-300 hover:-translate-y-1 hover:border-accent/40"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue/30 to-violet/30 text-accent">
                      <Icon size={17} aria-hidden />
                    </span>
                    <span className="text-sm font-semibold">{q.label}</span>
                  </li>
                )
              })}
            </ul>
          </Reveal>

          <Reveal delay={0.15} className="mt-10">
            <dl className="grid grid-cols-2 gap-6 border-t border-line/10 pt-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="order-2 mt-1 text-xs uppercase tracking-wider text-muted">{s.label}</dt>
                  <dd className="font-display text-4xl font-extrabold text-gradient md:text-5xl">
                    <CountUp to={s.value} />
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </Section>
  )
}
