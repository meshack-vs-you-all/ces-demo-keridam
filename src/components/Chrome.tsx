import { Link } from 'react-router'

import { brand, footer } from '../content'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line bg-surface-2">
      <div className="mx-auto max-w-[1520px] px-4 py-12 sm:px-6 lg:px-10">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-[18px] font-semibold tracking-[-0.02em]">{brand.name}</p>
            <p className="mt-2 text-[14px] text-muted">{footer.blurb}</p>
            <p className="mt-4 text-[13px] text-muted">{brand.address}</p>
            <p className="mt-1 text-[13px] text-muted">{brand.hours}</p>
          </div>
          {footer.groups.map((g) => (
            <div key={g.title}>
              <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-muted">{g.title}</p>
              <ul className="mt-3 space-y-2">
                {g.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-[15px] text-ink hover:underline">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <p className="text-[14px] font-semibold uppercase tracking-[0.12em] text-muted">Contact</p>
            <ul className="mt-3 space-y-2 text-[15px]">
              {brand.phones.map((p) => (
                <li key={p}><a href={`tel:${p.replace(/\s/g, '')}`} className="hover:underline">{p}</a></li>
              ))}
              <li><a href={`mailto:${brand.email}`} className="hover:underline">{brand.email}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-10 border-t border-line pt-6 text-center text-[12px] text-muted">
          {footer.legal} · Concept bar: this is a design concept, not the live site.
        </div>
      </div>
    </footer>
  )
}
