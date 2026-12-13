import { CalendarClock, GraduationCap, MapPin } from 'lucide-react'
import { profile } from '@/data/profile'
import { skillGroups } from '@/data/skills'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const fundamentals = skillGroups.find((g) => g.icon === 'cpu')?.items ?? []

export function Education() {
  return (
    <Section
      id="education"
      index="07"
      eyebrow="Education"
      title={
        <>
          Where the <span className="text-gradient">foundation</span> is built.
        </>
      }
      className="!pt-0"
    >
      <Reveal>
        <article className="card relative p-8 md:p-12">
          <span aria-hidden className="pointer-events-none absolute -bottom-6 -right-2 select-none font-display text-[9rem] font-extrabold leading-none text-line/[0.05] md:text-[16rem]">
            2027
          </span>
          <div className="relative grid gap-10 lg:grid-cols-[auto_1fr] lg:gap-14">
            <span className="grid h-20 w-20 place-items-center rounded-3xl bg-gradient-to-br from-blue to-violet text-white shadow-xl shadow-violet/30">
              <GraduationCap size={38} aria-hidden />
            </span>
            <div>
              <h3 className="text-2xl font-extrabold leading-tight tracking-tight md:text-4xl">Bachelor of Technology – Computer Engineering</h3>
              <p className="mt-3 font-display text-lg font-semibold text-gradient md:text-xl">{profile.college}</p>
              <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
                <span className="inline-flex items-center gap-2"><MapPin size={15} className="text-accent" aria-hidden /> Yavatmal, Maharashtra</span>
                <span className="inline-flex items-center gap-2"><CalendarClock size={15} className="text-accent" aria-hidden /> Expected Graduation: May 2027</span>
              </div>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">
                Currently pursuing final-year engineering studies, building a foundation in programming, databases, data structures, and computer science fundamentals.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {fundamentals.map((f) => (
                  <li key={f} className="tag">{f}</li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      </Reveal>
    </Section>
  )
}
