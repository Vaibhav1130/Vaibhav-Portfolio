import { motion, useReducedMotion } from 'framer-motion'
import { Camera, Layout, Music, PenTool, Plane, Sparkles } from 'lucide-react'
import { interests } from '@/data/about'
import { spotlight } from '@/lib/cn'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'

const icons = { pen: PenTool, layout: Layout, music: Music, plane: Plane, camera: Camera, sparkles: Sparkles }

export function BeyondCoding() {
  const reduce = useReducedMotion()
  return (
    <Section
      id="beyond"
      index="08"
      eyebrow="Beyond Coding"
      title={
        <>
          Life outside <span className="text-gradient">the editor.</span>
        </>
      }
      className="!pt-0"
    >
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-5">
        {interests.map((it, i) => {
          const Icon = icons[it.icon]
          return (
            <li key={it.label}>
              <Reveal delay={i * 0.07} className="h-full">
                <div onPointerMove={spotlight} className="spot card group flex h-full min-h-[190px] flex-col items-center justify-center gap-5 p-6 text-center transition duration-500 hover:-translate-y-1.5 hover:border-accent/40 md:min-h-[220px]">
                  <motion.span
                    animate={reduce ? undefined : { y: [0, -7, 0] }}
                    transition={{ duration: 4 + (i % 3), repeat: Infinity, ease: 'easeInOut', delay: i * 0.3 }}
                    className="relative grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-blue/35 to-violet/35 text-accent transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6 md:h-20 md:w-20"
                  >
                    <span aria-hidden className="absolute inset-0 rounded-2xl bg-cyan/20 opacity-0 blur-xl transition-opacity duration-500 group-hover:opacity-100" />
                    <Icon className="relative" size={30} aria-hidden />
                  </motion.span>
                  <span className="font-display text-base font-bold tracking-tight md:text-lg">{it.label}</span>
                </div>
              </Reveal>
            </li>
          )
        })}
      </ul>
    </Section>
  )
}
