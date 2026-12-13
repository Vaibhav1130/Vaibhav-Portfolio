export const cn = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ')

/** Updates --mx / --my so `.spot` cards can render a mouse-follow glow. */
export function spotlight(e: React.PointerEvent<HTMLElement>) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}
