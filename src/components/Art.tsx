import { useEffect, useRef } from 'react'

/** Decorative art that only paints after mount, so SSR/initial render stays clean. */
export function HeroArt({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    canvas.width = Math.max(1, Math.floor(w * dpr))
    canvas.height = Math.max(1, Math.floor(h * dpr))
    ctx.scale(dpr, dpr)
    const grad = ctx.createLinearGradient(0, 0, w, h)
    grad.addColorStop(0, '#f3ede6')
    grad.addColorStop(1, '#e6ddd2')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, w, h)
    ctx.fillStyle = 'rgba(20,18,16,0.06)'
    for (let i = 0; i < 60; i++) {
      ctx.beginPath()
      ctx.arc(Math.random() * w, Math.random() * h, Math.random() * 60 + 10, 0, Math.PI * 2)
      ctx.fill()
    }
  }, [])
  return <canvas ref={ref} className={className} aria-hidden />
}

export function Photo({ src, position = 'center', eager = false, className = '' }: { src: string; position?: string; eager?: boolean; className?: string }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      fetchPriority={eager ? 'high' : 'auto'}
      className={`h-full w-full object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  )
}

export function AvatarStack({ size = 48 }: { size?: number }) {
  const colors = ['#d9cfc2', '#c9bdaa', '#b8a892']
  return (
    <div className="flex -space-x-3" aria-hidden>
      {colors.map((c, i) => (
        <span key={i} className="ring-2 ring-white/40 rounded-full" style={{ width: size, height: size, background: c, display: 'inline-block' }} />
      ))}
    </div>
  )
}
