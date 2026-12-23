import { useId, useState } from 'react'
import { Link } from 'react-router'

import { brand, PHOTOS } from '../content'
import { cx } from '../lib/cx'

export function Logo({ tone = 'glass', withName = false, className }: { tone?: 'glass' | 'solid'; withName?: boolean; className?: string }) {
  return (
    <Link to="/" aria-label={`${brand.name} home`} className={cx('inline-flex items-center gap-3', className)}>
      <span className={cx('round grid size-[52px] place-items-center rounded-full', tone === 'glass' ? 'bg-white/35 backdrop-blur-md' : 'bg-white shadow-card')}>
        <LogoMark className="size-7" />
      </span>
      {withName && <span className="text-[22px] font-semibold tracking-[-0.03em]">{brand.name}</span>}
    </Link>
  )
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <path d="M16 3c4.6 6.2 9 11.2 9 16.4A9 9 0 0 1 7 19.4C7 14.2 11.4 9.2 16 3z" fill="#141210" />
      <path d="M12.4 19.6a4 4 0 0 0 3 3.6" stroke="#fff" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="24.5" cy="7.5" r="2.5" fill="#141210" />
    </svg>
  )
}

const faces = [
  { bg: '#cdbfb3', skin: '#e9c7ad', hair: '#3d2a20', style: 'bob' },
  { bg: '#b9c3b0', skin: '#c99878', hair: '#1f1814', style: 'curls' },
  { bg: '#d8c7bb', skin: '#f0d2bd', hair: '#8a4b2a', style: 'bun' },
  { bg: '#c3b5ab', skin: '#a8714f', hair: '#16110e', style: 'short' },
] as const

export function Avatar({ index = 0, size = 48, className, ring = true }: { index?: number; size?: number; className?: string; ring?: boolean }) {
  const f = faces[index % faces.length]
  const clip = useId().replace(/:/g, '')
  const photo = PHOTOS.avatars.length ? PHOTOS.avatars[index % PHOTOS.avatars.length] : undefined
  if (photo)
    return <img src={photo} alt="" width={size} height={size} loading="lazy" decoding="async" className={cx('round shrink-0 rounded-full object-cover', ring && 'ring-[3px] ring-white/80', className)} style={{ width: size, height: size }} />
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} className={cx('round shrink-0 rounded-full', ring && 'ring-[3px] ring-white/80', className)} aria-hidden>
      <clipPath id={clip}><circle cx="24" cy="24" r="24" /></clipPath>
      <g clipPath={`url(#${clip})`}>
        <rect width="48" height="48" fill={f.bg} />
        <ellipse cx="24" cy="22" rx="8.5" ry="10" fill={f.skin} />
        <circle cx="21" cy="22" r="0.9" fill="#2c2420" />
        <circle cx="27" cy="22" r="0.9" fill="#2c2420" />
      </g>
    </svg>
  )
}

export function AvatarStack({ size = 56, className }: { size?: number; className?: string }) {
  return (
    <div className={cx('relative', className)} style={{ width: size * 2.1, height: size * 1.75 }} aria-hidden>
      <Avatar index={0} size={size} className="absolute left-[30%] top-0" />
      <Avatar index={1} size={size} className="absolute bottom-0 left-0" />
      <Avatar index={3} size={size} className="absolute bottom-[6%] right-0" />
    </div>
  )
}

export function Photo({ src, alt = '', className, position = 'center', eager }: { src?: string; alt?: string; className?: string; position?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) return <HeroArt className={className} />
  return <img src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} className={cx('h-full w-full object-cover', className)} style={{ objectPosition: position }} />
}

export function HeroArt({ className }: { className?: string }) {
  const raw = useId().replace(/:/g, '')
  const id = (s: string) => `${raw}-${s}`
  return (
    <div className={cx('pointer-events-none flex items-end justify-center [container-type:size]', className)} aria-hidden>
      <div className="relative aspect-[600/760]" style={{ width: 'min(100cqw, calc(100cqh * 600 / 760))' }}>
        <svg viewBox="0 0 600 760" className="h-full w-full">
          <defs>
            <radialGradient id={id('glow')} cx="50%" cy="50%" r="50%">
              <stop offset="0" stopColor="#f2e6da" stopOpacity="0.9" />
              <stop offset="0.42" stopColor="#e3d5c9" stopOpacity="0.32" />
              <stop offset="0.72" stopColor="#d9ccc1" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id('serum')} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f2c25f" />
              <stop offset="0.55" stopColor="#d89a2e" />
              <stop offset="1" stopColor="#b8761d" />
            </linearGradient>
          </defs>
          <circle cx="300" cy="360" r="300" fill={`url(#${id('glow')})`} />
        </svg>
      </div>
    </div>
  )
}
