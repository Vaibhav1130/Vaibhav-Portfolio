import { animate, motion } from 'framer-motion'
import { useEffect, useId, useMemo, useState } from 'react'
import { useLockBody } from '@/hooks/useLockBody'

function blobPath(cx: number, cy: number, r: number, amp: number, lobes: number, steps = 220) {
  let d = ''
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2
    const rr = r + amp * Math.sin(lobes * t)
    d += `${i === 0 ? 'M' : 'L'}${(cx + rr * Math.cos(t)).toFixed(2)} ${(cy + rr * Math.sin(t)).toFixed(2)} `
  }
  return d + 'Z'
}

export function Preloader({ onDone }: { onDone: () => void }) {
  const id = useId()
  const [count, setCount] = useState(0)
  const d = useMemo(() => blobPath(120, 120, 92, 7, 9), [])
  useLockBody(true)

  useEffect(() => {
    const controls = animate(0, 100, {
      duration: 2,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setCount(Math.round(v)),
      onComplete: () => setTimeout(onDone, 250),
    })
    return () => controls.stop()
  }, [onDone])

  return (
    <motion.div
      role="status"
      aria-label="Loading portfolio"
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-bg"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="relative h-60 w-60">
        <svg viewBox="0 0 240 240" className="absolute inset-0 h-full w-full" aria-hidden>
          <defs>
            <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22d3ee" />
              <stop offset=".5" stopColor="#3b82f6" />
              <stop offset="1" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>
          <path d={d} fill="none" stroke="rgb(var(--line) / 0.08)" strokeWidth="1.5" />
          <motion.path
            d={d}
            fill="none"
            stroke={`url(#${id})`}
            strokeWidth="2.5"
            strokeLinecap="round"
            initial={{ pathLength: 0 } as never}
            animate={{ pathLength: 1 } as never}
            transition={{ duration: 2, ease: [0.65, 0, 0.35, 1] }}
          />
        </svg>
        <motion.div
          className="absolute inset-0 flex items-center justify-center font-display text-4xl font-extrabold tracking-[0.3em] text-fg"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <span className="translate-x-[0.15em]">VM</span>
        </motion.div>
      </div>
      <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.35em] text-muted">Vaibhav Mahale · Portfolio</p>
      <p className="absolute bottom-8 right-8 font-mono text-5xl font-medium tabular-nums text-fg/80 md:text-7xl">
        {String(count).padStart(3, '0')}
      </p>
    </motion.div>
  )
}
