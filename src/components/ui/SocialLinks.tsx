import { Github, Linkedin, Mail } from 'lucide-react'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'

const items = [
  { label: 'GitHub', icon: Github, href: profile.social.github, external: true },
  { label: 'LinkedIn', icon: Linkedin, href: profile.social.linkedin, external: true },
  { label: 'Email', icon: Mail, href: `mailto:${profile.email}`, external: false },
]

export function SocialLinks({ className, withLabels = false }: { className?: string; withLabels?: boolean }) {
  return (
    <ul className={cn('flex flex-wrap items-center gap-3', className)}>
      {items.map(({ label, icon: Icon, href, external }) => {
        const base = cn(
          'inline-flex items-center gap-2 rounded-full border text-sm font-medium transition duration-300',
          withLabels ? 'px-4 py-2.5' : 'h-11 w-11 justify-center',
        )
        return (
          <li key={label}>
            {href ? (
              <a
                href={href}
                aria-label={label}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className={cn(base, 'glass hover:-translate-y-1 hover:border-accent/60 hover:text-accent')}
              >
                <Icon size={18} aria-hidden />
                {withLabels && label}
              </a>
            ) : (
              <span
                role="img"
                aria-label={`${label} link coming soon`}
                title={`${label} link coming soon`}
                className={cn(base, 'cursor-not-allowed border-dashed border-line/20 text-muted/70')}
              >
                <Icon size={18} aria-hidden />
                {withLabels && <>{label} · soon</>}
              </span>
            )}
          </li>
        )
      })}
    </ul>
  )
}
