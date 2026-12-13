import { AlertCircle, ArrowUpRight, CheckCircle2, Info, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { useRef, useState } from 'react'
import { profile } from '@/data/profile'
import { cn } from '@/lib/cn'
import { Reveal } from '../ui/Reveal'
import { SocialLinks } from '../ui/SocialLinks'

type Fields = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'sent' | 'error' | 'mailto'

const empty: Fields = { name: '', email: '', subject: '', message: '' }

function validate(f: Fields): Errors {
  const e: Errors = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (f.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  return e
}

const infoItems = [
  { icon: Mail, label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
  { icon: Phone, label: 'Phone', value: profile.phone, href: profile.phoneHref },
  { icon: MapPin, label: 'Location', value: profile.location },
]

export function Contact() {
  const [values, setValues] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const connected = Boolean(profile.formEndpoint)

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(values)
    setErrors(errs)
    const first = (Object.keys(errs) as (keyof Fields)[])[0]
    if (first) return formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus()

    if (!connected) {
      const body = `${values.message}\n\n— ${values.name} (${values.email})`
      window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`
      return setStatus('mailto')
    }
    setStatus('sending')
    try {
      const res = await fetch(profile.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(values),
      })
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
      setValues(empty)
    } catch {
      setStatus('error')
    }
  }

  const field = (k: keyof Fields) =>
    cn(
      'w-full rounded-2xl border bg-bg/40 px-4 py-3.5 text-base outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/15',
      errors[k] ? 'border-red-400/70' : 'border-line/15',
    )

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative py-24 md:py-32">
      <div aria-hidden className="absolute inset-x-0 top-1/2 -z-10 mx-auto h-[420px] max-w-4xl -translate-y-1/2 rounded-full bg-gradient-to-r from-blue/20 via-violet/20 to-cyan/20 blur-[120px]" />
      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow">09 — Contact</p>
            <h2 id="contact-title" className="mt-5 text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-5xl md:text-6xl">
              Let's Build Something <span className="text-gradient">Amazing Together.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-muted md:text-lg">
              I'm always interested in connecting with people, exploring opportunities, collaborating on ideas, and building meaningful digital experiences.
            </p>

            <ul className="mt-10 space-y-3">
              {infoItems.map(({ icon: Icon, label, value, href }) => {
                const inner = (
                  <>
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-blue/35 to-violet/35 text-accent">
                      <Icon size={20} aria-hidden />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{label}</span>
                      <span className="block break-words font-semibold">{value}</span>
                    </span>
                    {href && <ArrowUpRight size={18} className="ml-auto text-muted transition group-hover:text-accent" aria-hidden />}
                  </>
                )
                return (
                  <li key={label}>
                    {href ? (
                      <a href={href} className="card group flex items-center gap-4 p-4 transition hover:border-accent/40">{inner}</a>
                    ) : (
                      <div className="card flex items-center gap-4 p-4">{inner}</div>
                    )}
                  </li>
                )
              })}
            </ul>
            <SocialLinks withLabels className="mt-8" />
          </Reveal>

          <Reveal delay={0.1}>
            <form ref={formRef} onSubmit={onSubmit} noValidate aria-label="Contact form" className="card p-6 sm:p-8 md:p-10">
              {!connected && (
                <p className="mb-6 flex items-start gap-3 rounded-2xl border border-cyan/30 bg-cyan/10 p-4 text-sm text-fg/90">
                  <Info size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden />
                  <span>
                    The form isn't connected to a form service yet, so sending will open your email app with this message pre-filled. <span className="text-muted">(Site owner: set <code className="font-mono text-xs">VITE_FORM_ENDPOINT</code> — see README.)</span>
                  </span>
                </p>
              )}
              <div className="grid gap-5 sm:grid-cols-2">
                {(['name', 'email'] as const).map((k) => (
                  <div key={k}>
                    <label htmlFor={`f-${k}`} className="mb-2 block text-sm font-semibold capitalize">{k}</label>
                    <input id={`f-${k}`} name={k} type={k === 'email' ? 'email' : 'text'} autoComplete={k} value={values[k]} onChange={set(k)} aria-invalid={!!errors[k]} aria-describedby={errors[k] ? `e-${k}` : undefined} placeholder={k === 'name' ? 'Your name' : 'you@example.com'} className={field(k)} />
                    {errors[k] && <p id={`e-${k}`} className="mt-2 text-sm text-red-400">{errors[k]}</p>}
                  </div>
                ))}
              </div>
              <div className="mt-5">
                <label htmlFor="f-subject" className="mb-2 block text-sm font-semibold">Subject</label>
                <input id="f-subject" name="subject" type="text" value={values.subject} onChange={set('subject')} aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'e-subject' : undefined} placeholder="What's this about?" className={field('subject')} />
                {errors.subject && <p id="e-subject" className="mt-2 text-sm text-red-400">{errors.subject}</p>}
              </div>
              <div className="mt-5">
                <label htmlFor="f-message" className="mb-2 block text-sm font-semibold">Message</label>
                <textarea id="f-message" name="message" rows={6} value={values.message} onChange={set('message')} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'e-message' : undefined} placeholder="Tell me a bit about your idea or opportunity…" className={cn(field('message'), 'resize-y')} />
                {errors.message && <p id="e-message" className="mt-2 text-sm text-red-400">{errors.message}</p>}
              </div>

              <button type="submit" disabled={status === 'sending'} className="btn btn-primary mt-7 w-full sm:w-auto disabled:opacity-60">
                {status === 'sending' ? <Loader2 size={17} className="animate-spin" aria-hidden /> : <Send size={17} aria-hidden />}
                {status === 'sending' ? 'Sending…' : connected ? 'Send Message' : 'Compose Email'}
              </button>

              <div aria-live="polite" className="mt-5 empty:hidden">
                {status === 'sent' && (
                  <p className="flex items-center gap-2 text-sm font-medium text-emerald-400"><CheckCircle2 size={18} aria-hidden /> Thanks! Your message has been sent.</p>
                )}
                {status === 'mailto' && (
                  <p className="flex items-center gap-2 text-sm font-medium text-accent"><CheckCircle2 size={18} aria-hidden /> Your email app should now be open with the message ready to send.</p>
                )}
                {status === 'error' && (
                  <p className="flex items-center gap-2 text-sm font-medium text-red-400"><AlertCircle size={18} aria-hidden /> Something went wrong. Please email me directly at {profile.email}.</p>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
