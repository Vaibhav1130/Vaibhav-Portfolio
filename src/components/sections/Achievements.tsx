import { Award, Bot, Code2, ExternalLink, Trophy } from 'lucide-react'
import { achievements, certifications } from '@/data/achievements'
import { cn, spotlight } from '@/lib/cn'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const icons = { trophy: Trophy, bot: Bot, code: Code2 }

export function Achievements() {
  return (
    <Section
      id="achievements"
      index="05"
      eyebrow="Achievements"
      title={
        <>
          Recognition &amp; <span className="text-gradient">hackathons.</span>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-3">
        {achievements.map((a, i) => {
          const Icon = icons[a.icon]
          return (
            <Reveal key={a.title} delay={i * 0.1} className={cn(a.top && 'md:col-span-3 lg:col-span-1')}>
              <article
                onPointerMove={spotlight}
                className={cn(
                  'spot card group h-full p-7 transition duration-500 hover:-translate-y-1.5',
                  a.top ? 'border-transparent bg-gradient-to-br from-blue/25 via-violet/20 to-cyan/15 ring-1 ring-accent/40' : 'hover:border-accent/40',
                )}
              >
                <div className="flex items-start justify-between">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-blue to-violet text-white shadow-lg shadow-violet/30 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Icon size={26} aria-hidden />
                  </span>
                  {a.highlight && (
                    <span className="font-display text-5xl font-extrabold leading-none text-gradient" aria-label={a.highlight}>
                      {a.highlight}
                    </span>
                  )}
                </div>
                <h3 className="mt-6 text-xl font-bold leading-snug tracking-tight">
                  {a.highlight ? <span className="sr-only">{a.highlight} – </span> : null}
                  {a.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted md:text-base">{a.description}</p>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

export function Certifications() {
  return (
    <Section
      id="certifications"
      index="06"
      eyebrow="Certifications"
      title={
        <>
          Always <span className="text-gradient">levelling up.</span>
        </>
      }
      className="!pt-0"
    >
      <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-12">
        {certifications.map((c, i) => (
          <li key={c.title} className={cn(i < 3 ? 'lg:col-span-4' : 'lg:col-span-3')}>
            <Reveal delay={(i % 4) * 0.07} className="h-full">
              <article onPointerMove={spotlight} className="spot card group flex h-full flex-col p-6 transition duration-500 hover:-translate-y-1 hover:border-accent/40">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Award size={19} aria-hidden />
                </span>
                <h3 className="mt-5 text-base font-bold leading-snug tracking-tight md:text-[17px]">{c.title}</h3>
                <p className="mt-2 text-sm text-muted">{c.issuer}</p>
                {c.meta && <p className="mt-2 font-mono text-xs text-accent">{c.meta}</p>}
                {c.url && (
                  <a href={c.url} target="_blank" rel="noopener noreferrer" className="mt-auto inline-flex items-center gap-1.5 pt-5 text-sm font-semibold text-accent hover:underline">
                    View certificate <ExternalLink size={14} aria-hidden />
                  </a>
                )}
              </article>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  )
}
