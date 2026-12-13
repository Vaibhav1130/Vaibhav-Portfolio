import { motion, useMotionValue, useReducedMotion, useSpring, useTransform, type Variants } from 'framer-motion'
import { ArrowDown, Download, Mail } from 'lucide-react'
import { useEffect } from 'react'
import cutout from '@/assets/vaibhav-cutout.webp'
import { profile } from '@/data/profile'
import { useTyping } from '@/hooks/useTyping'
import { SocialLinks } from '../ui/SocialLinks'

const letters = (word: string) => word.split('')

const letterV: Variants = {
  hidden: { y: '115%' },
  show: (i: number) => ({ y: 0, transition: { delay: 0.05 * i, duration: 0.9, ease: [0.22, 1, 0.36, 1] } }),
}
const fadeUp: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: (i: number = 0) => ({ opacity: 1, y: 0, transition: { delay: 0.5 + i * 0.1, duration: 0.8, ease: [0.22, 1, 0.36, 1] } }),
}

const chips = [
  { label: 'Python', cls: 'left-[9%] top-[44%]', depth: 1, delay: 0 },
  { label: 'Data Analytics', cls: 'left-[16%] top-[64%]', depth: 0.6, delay: 0.8 },
  { label: 'UI/UX Design', cls: 'right-[10%] top-[40%]', depth: 0.9, delay: 0.4 },
  { label: 'AI Agents', cls: 'right-[15%] top-[62%]', depth: 0.7, delay: 1.2 },
]

function Name({ word, outline, offset = 0 }: { word: string; outline?: boolean; offset?: number }) {
  return (
    <span className={`block overflow-hidden pb-[0.06em] ${outline ? 'stroke-text' : 'text-fade'}`} aria-hidden>
      {letters(word).map((l, i) => (
        <motion.span key={i} custom={i + offset} variants={letterV} className="inline-block">
          {l}
        </motion.span>
      ))}
    </span>
  )
}

export function Hero({ ready }: { ready: boolean }) {
  const reduce = useReducedMotion()
  const role = useTyping(profile.roles, ready)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 55, damping: 18 })
  const sy = useSpring(my, { stiffness: 55, damping: 18 })
  const photoX = useTransform(sx, (v) => v * 16)
  const photoY = useTransform(sy, (v) => v * 8)
  const nameX = useTransform(sx, (v) => v * -36)
  const chipX = useTransform(sx, (v) => v * 52)

  useEffect(() => {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
    const move = (e: MouseEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('mousemove', move, { passive: true })
    return () => window.removeEventListener('mousemove', move)
  }, [reduce, mx, my])

  return (
    <section id="home" aria-label="Introduction" className="relative isolate overflow-hidden">
      <motion.div initial="hidden" animate={ready ? 'show' : 'hidden'} className="relative">
        {/* ───────── Stage: backdrop + giant name + portrait ───────── */}
        <div className="relative h-[74svh] min-h-[540px] xl:h-[100svh] xl:min-h-[720px]">
          <div aria-hidden className="grid-lines absolute inset-0 -z-10" />
          <div aria-hidden className="absolute -left-40 top-20 -z-10 h-[460px] w-[460px] rounded-full bg-blue/25 blur-[130px]" />
          <div aria-hidden className="absolute -right-40 top-40 -z-10 h-[460px] w-[460px] rounded-full bg-violet/25 blur-[130px]" />
          <div aria-hidden className="hero-beam absolute left-1/2 top-0 -z-10 h-[95%] w-[150%] -translate-x-1/2" />

          {/* eyebrow */}
          <motion.p
            variants={fadeUp}
            custom={0}
            className="absolute inset-x-0 top-[92px] z-20 mx-auto flex w-fit items-center gap-3 rounded-full border border-line/10 bg-surface/40 px-4 py-2 font-mono text-[11px] uppercase tracking-[0.2em] text-muted backdrop-blur-md sm:text-xs"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-pulse-ring rounded-full bg-cyan" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan" />
            </span>
            Hi, I'm Vaibhav Mahale.
          </motion.p>

          {/* giant name — sits behind the portrait */}
          <motion.div
            aria-hidden
            style={{ x: nameX, fontSize: 'clamp(3.4rem, 18.5vw, 17.5rem)' }}
            className="absolute inset-x-0 top-[24%] z-0 sm:top-[20%] select-none text-center font-display font-extrabold uppercase leading-[0.82] tracking-[-0.05em] xl:top-[15%]"
          >
            <Name word="Vaibhav" />
            <Name word="Mahale" outline offset={7} />
          </motion.div>

          {/* glow behind head */}
          <div aria-hidden className="absolute bottom-[8%] left-1/2 z-[5] h-[55%] w-[min(60vw,640px)] -translate-x-1/2 rounded-full bg-gradient-to-t from-violet/35 via-blue/25 to-transparent blur-[90px]" />

          {/* portrait */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex h-[70%] justify-center xl:h-[80%]">
            <motion.div
              style={{ x: photoX, y: photoY }}
              variants={{ hidden: { opacity: 0, y: 60, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: { delay: 0.35, duration: 1.1, ease: [0.22, 1, 0.36, 1] } } }}
              className="h-full"
            >
              <img
                src={cutout}
                alt="Portrait of Vaibhav Mahale, smiling, wearing glasses and a black t-shirt"
                width={1400}
                height={1448}
                fetchPriority="high"
                decoding="async"
                className="fade-bottom h-full w-auto max-w-none object-contain object-bottom drop-shadow-[0_0_60px_rgb(var(--blue)/0.25)]"
              />
            </motion.div>
          </div>

          {/* floating skill chips (desktop) */}
          {chips.map((c) => (
            <motion.div key={c.label} aria-hidden style={{ x: chipX }} className={`absolute z-20 hidden xl:block ${c.cls}`}>
              <motion.span
                variants={fadeUp}
                custom={3}
                className="glass block animate-float rounded-full px-4 py-2 font-mono text-xs text-fg/90 shadow-lg"
                style={{ animationDelay: `${c.delay}s` }}
              >
                {c.label}
              </motion.span>
            </motion.div>
          ))}
        </div>

        {/* ───────── Copy + calls to action ───────── */}
        <div className="container-x relative z-20 -mt-14 pb-16 sm:-mt-20 xl:absolute xl:inset-x-0 xl:bottom-10 xl:mt-0 xl:pb-0">
          <div className="grid items-end gap-8 xl:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] xl:gap-10">
            <motion.div variants={fadeUp} custom={1} className="order-1 text-center xl:order-1 xl:text-left">
              <h1 className="mx-auto max-w-xl font-display text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-4xl xl:mx-0 xl:text-[2.2rem] 2xl:text-[2.6rem]">
                Building Digital Experiences Through <span className="text-gradient">Code, Data &amp; Design.</span>
              </h1>
            </motion.div>

            <motion.div variants={fadeUp} custom={3} className="order-3 flex flex-wrap items-center justify-center gap-3 xl:order-2 xl:pb-1">
              <a href="#projects" className="btn btn-primary group">
                View My Work <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" aria-hidden />
              </a>
              <a href={profile.resumeUrl} download className="btn btn-ghost">
                <Download size={16} aria-hidden /> Download Resume
              </a>
              <a href="#contact" className="btn btn-ghost">
                <Mail size={16} aria-hidden /> Contact Me
              </a>
            </motion.div>

            <motion.div variants={fadeUp} custom={2} className="order-2 mx-auto max-w-xl text-center xl:order-3 xl:mx-0 xl:ml-auto xl:max-w-sm xl:text-right">
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                I'm a final-year Computer Engineering student passionate about software development, data analytics, artificial intelligence, and UI/UX design. I enjoy transforming ideas into practical digital solutions and continuously learning new technologies.
              </p>
              <p className="mt-4 font-mono text-sm text-fg/90" aria-live="off">
                <span className="text-muted">I'm a </span>
                <span className="text-accent">{role}</span>
                <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-blink bg-accent" aria-hidden />
              </p>
              <SocialLinks className="mt-5 justify-center xl:justify-end" />
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}
