import Link from 'next/link'
import { useState } from 'react'

const links = [
  { href: '/', label: 'Home' },
  { href: '/menu', label: 'Menu' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Header({ site }) {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-espresso text-paper border-b border-gold/20">
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between h-20">
        <Link href="/" className="font-display italic text-3xl tracking-wide text-paper hover:text-gold transition-colors">
          {site?.name || 'Tutto Calcio'}
        </Link>

        <nav className="hidden md:flex items-center gap-9 font-mono text-[11px] uppercase tracking-[0.2em] text-paper/70">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="hover:text-gold transition-colors">
              {l.label}
            </Link>
          ))}
          <a
            href={site?.orderLinks?.[0]?.url || '#'}
            target="_blank"
            rel="noreferrer"
            className="border border-gold/60 text-gold hover:bg-gold hover:text-espresso px-5 py-2.5 transition-colors"
          >
            Order Now
          </a>
        </nav>

        <button
          className="md:hidden text-paper"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          aria-expanded={open}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            {open ? <path d="M18 6L6 18M6 6l12 12" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-espresso border-t border-gold/20 px-6 py-6 flex flex-col gap-5 font-mono text-xs uppercase tracking-[0.2em] text-paper/80">
          {links.map((l) => (
            <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className="hover:text-gold transition-colors">
              {l.label}
            </Link>
          ))}
          <a
            href={site?.orderLinks?.[0]?.url || '#'}
            target="_blank"
            rel="noreferrer"
            className="border border-gold/60 text-gold px-5 py-2.5 text-center"
          >
            Order Now
          </a>
        </div>
      )}
    </header>
  )
}
