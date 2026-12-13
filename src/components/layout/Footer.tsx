import { profile } from '@/data/profile'
import { SocialLinks } from '../ui/SocialLinks'

export function Footer() {
  return (
    <footer className="relative border-t border-line/10 py-10">
      <div className="container-x flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold">{profile.name}</p>
          <p className="mt-1 text-sm text-muted">
            © {new Date().getFullYear()} · Designed & built with React, TypeScript, Tailwind CSS and Framer Motion.
          </p>
        </div>
        <SocialLinks />
      </div>
    </footer>
  )
}
