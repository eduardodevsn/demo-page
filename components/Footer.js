export default function Footer({ site }) {
  return (
    <footer className="bg-espresso-dark text-paper/70 border-t border-gold/15">
      <div className="max-w-6xl mx-auto px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="font-display italic text-4xl text-paper mb-4">{site?.name}</div>
          <p className="font-serif text-sm leading-relaxed text-paper/60 max-w-xs">
            {site?.subName} — real Italian espresso and a home for every match, in the heart of Whitestone.
          </p>
        </div>

        <div className="font-mono text-[11px] uppercase tracking-[0.2em]">
          <p className="text-gold/70 mb-3">Visit</p>
          <p className="text-paper/70 normal-case tracking-normal font-serif text-sm leading-relaxed">{site?.address}</p>
          <p className="text-paper/70 normal-case tracking-normal font-serif text-sm mt-1">{site?.phone}</p>
        </div>

        <div className="font-mono text-[11px] uppercase tracking-[0.2em]">
          <p className="text-gold/70 mb-3">Hours</p>
          <ul className="space-y-1.5">
            {(site?.hours || []).map((h, i) => (
              <li key={i} className="flex justify-between gap-4 text-paper/70 normal-case tracking-normal font-serif text-sm">
                <span>{h.day}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-gold/10 py-5 text-center font-mono text-[10px] text-paper/35 uppercase tracking-[0.2em]">
        © {new Date().getFullYear()} {site?.name} — Whitestone, Queens
      </div>
    </footer>
  )
}
