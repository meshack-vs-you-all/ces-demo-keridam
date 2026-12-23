import { Menu, Phone, X } from 'lucide-react'
import { useState } from 'react'
import { Link, useLocation } from 'react-router'

import { brand } from '../content'

export function Nav({ tone = 'solid' }: { tone?: 'solid' | 'overlay' }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const overlay = tone === 'overlay'
  return (
    <header className={overlay ? 'relative z-20' : ''}>
      <div className={`flex items-center justify-between gap-4 ${overlay ? 'text-white' : 'text-ink'}`}>
        <Link to="/" className="text-[18px] font-semibold tracking-[-0.02em]">{brand.name}</Link>
        <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
          <Link to="/" className="text-[15px] hover:opacity-80">Home</Link>
          <Link to="/about" className="text-[15px] hover:opacity-80">About</Link>
          <Link to="/contact" className="text-[15px] hover:opacity-80">Contact</Link>
          <a href={`tel:${brand.phones[0].replace(/\s/g, '')}`} className="inline-flex h-10 items-center gap-2 rounded-pill border border-current/30 px-4 text-[14px] font-medium hover:bg-white/10">
            <Phone className="size-4" aria-hidden /> Call now
          </a>
        </nav>
        <button type="button" className="md:hidden" onClick={() => setOpen((v) => !v)} aria-label="Menu">
          {open ? <X className="size-6" /> : <Menu className="size-6" />}
        </button>
      </div>
      {open && (
        <div className={`mt-3 rounded-card p-4 md:hidden ${overlay ? 'bg-black/40 backdrop-blur' : 'bg-surface-2'}`}>
          <nav className="flex flex-col gap-3" aria-label="Mobile">
            <Link to="/" onClick={() => setOpen(false)} className="text-[16px]">Home</Link>
            <Link to="/about" onClick={() => setOpen(false)} className="text-[16px]">About</Link>
            <Link to="/contact" onClick={() => setOpen(false)} className="text-[16px]">Contact</Link>
            <a href={`tel:${brand.phones[0].replace(/\s/g, '')}`} className="text-[16px]">Call now</a>
          </nav>
        </div>
      )}
      <span className="sr-only">{pathname}</span>
    </header>
  )
}
