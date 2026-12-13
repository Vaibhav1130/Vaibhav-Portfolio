const words = ['Software Development', 'Data Analytics', 'Artificial Intelligence', 'UI/UX Design', 'Python', 'Problem Solving']

function Row({ reverse, outline }: { reverse?: boolean; outline?: boolean }) {
  const items = [...words, ...words]
  return (
    <div className="flex overflow-hidden" aria-hidden>
      <div className={`flex shrink-0 items-center gap-8 pr-8 ${reverse ? 'animate-marquee-rev' : 'animate-marquee'}`} style={{ width: 'max-content' }}>
        {[...items, ...items].map((w, i) => (
          <span key={i} className="flex items-center gap-8">
            <span className={`whitespace-nowrap font-display text-5xl font-extrabold uppercase tracking-tight md:text-7xl ${outline ? 'stroke-text' : 'text-fade'}`}>
              {w}
            </span>
            <span className="text-3xl text-accent">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

export function Marquee() {
  return (
    <div className="relative select-none space-y-3 overflow-hidden border-y border-line/10 py-8" role="presentation">
      <Row />
      <Row reverse outline />
    </div>
  )
}
