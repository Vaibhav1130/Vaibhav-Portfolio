import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
import { cn } from '@/lib/cn'

interface SectionProps {
  id: string
  index: string
  eyebrow: string
  title: ReactNode
  description?: ReactNode
  children: ReactNode
  className?: string
}

export function Section({ id, index, eyebrow, title, description, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('relative py-24 md:py-32', className)}>
      <div className="container-x">
        <Reveal className="mb-12 max-w-3xl md:mb-16">
          <p className="eyebrow">
            {index} — {eyebrow}
          </p>
          <h2 id={`${id}-title`} className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
            {title}
          </h2>
          {description && <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{description}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
