import { BarChart3, Code2, Cpu, Database, GitBranch, Globe, Palette } from 'lucide-react'
import { skillGroups } from '@/data/skills'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { cn, spotlight } from '@/lib/cn'

const icons = { code: Code2, globe: Globe, chart: BarChart3, database: Database, palette: Palette, git: GitBranch, cpu: Cpu }

export function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Technical Skills"
      title={
        <>
          The toolkit I <span className="text-gradient">build with.</span>
        </>
      }
      description="Languages, frameworks, tools and fundamentals I use across software, data and design work."
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => {
          const Icon = icons[g.icon]
          return (
            <Reveal key={g.title} delay={(i % 3) * 0.08} className={cn(g.wide && 'lg:col-span-3')}>
              <article onPointerMove={spotlight} className="spot card group h-full p-6 transition duration-500 hover:-translate-y-1.5 hover:border-accent/40 md:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue/35 to-violet/35 text-accent transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                    <Icon size={20} aria-hidden />
                  </span>
                  <h3 className="text-lg font-bold tracking-tight">{g.title}</h3>
                </div>
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {g.items.map((s) => (
                    <li key={s} className="tag">
                      {s}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
