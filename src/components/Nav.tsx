import { Menu } from 'lucide-react'
import { useState } from 'react'
import { NavLink } from 'react-router'

import { nav } from '../content'
import { cx } from '../lib/cx'
import { Drawer } from './Drawer'
import { IconButton } from './ui'
import { Logo } from './Art'

/** Site header. `overlay` sits on the hero photo; `solid` on the page. */
export function Nav({ tone = 'solid' }: { tone?: 'overlay' | 'solid' }) {
  const [menu, setMenu] = useState(false)
  const glass = tone === 'overlay'
  const iconTone = glass ? 'glass' : 'solid'
  return (
    <header className={cx('relative z-20 flex items-center gap-4 lg:gap-10', glass && 'on-dark')}>
      <Logo tone={glass ? 'glass' : 'solid'} withName />
      <nav aria-label="Main" className="hidden md:block">
        <ul className="flex items-center gap-1">
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={cx(
                  'inline-flex h-11 items-center rounded-pill px-4 text-[17px] transition-colors duration-200',
                  glass ? 'text-white hover:bg-white/15' : 'text-ink-2 hover:bg-ink/5',
                )}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="ml-auto flex items-center gap-2 sm:gap-3">
        <a href="tel:+254702952154" className={cx('hidden sm:inline-flex h-11 items-center rounded-pill px-4 text-[17px] font-medium', glass ? 'bg-white text-ink' : 'bg-ink text-white hover:bg-ink-2')}>
          Call now
        </a>
        <IconButton label="Open menu" tone={iconTone} size="lg" className="md:hidden" onClick={() => setMenu(true)}>
          <Menu aria-hidden />
        </IconButton>
      </div>
      <Drawer open={menu} onClose={() => setMenu(false)} title="Menu">
        <nav aria-label="Mobile">
          <ul className="space-y-1">
            {nav.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  onClick={() => setMenu(false)}
                  className="flex h-14 items-center rounded-field px-4 text-[20px] font-medium tracking-[-0.02em] hover:bg-white/60"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
            <li>
              <a href="tel:+254702952154" className="flex h-14 items-center rounded-field px-4 text-[20px] font-medium tracking-[-0.02em] hover:bg-white/60">
                Call +254 702 952 154
              </a>
            </li>
          </ul>
        </nav>
      </Drawer>
    </header>
  )
}
