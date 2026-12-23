import { AlertCircle, Check, ChevronDown, Loader2 } from 'lucide-react'
import { type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react'
import { Link } from 'react-router'

export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-10 ${className}`}>{children}</div>
}

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`rounded-card border border-line bg-surface shadow-card ${className}`}>{children}</div>
}

export function Button({ children, loading, size = 'md', variant = 'primary', className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean; size?: 'sm' | 'md' | 'lg'; variant?: 'primary' | 'secondary' | 'ghost' }) {
  const sizes = { sm: 'h-9 px-4 text-[14px]', md: 'h-11 px-5 text-[15px]', lg: 'h-12 px-6 text-[16px]' }
  const variants = { primary: 'bg-ink text-white hover:bg-ink/90', secondary: 'bg-surface-2 text-ink hover:bg-surface-3', ghost: 'text-ink hover:bg-surface-2' }
  return (
    <button {...rest} disabled={rest.disabled || loading} className={`inline-flex items-center justify-center gap-2 rounded-pill font-medium transition ${sizes[size]} ${variants[variant]} ${className}`}>
      {loading && <Loader2 className="size-4 animate-spin" aria-hidden />}
      {children}
    </button>
  )
}

export function ButtonLink({ to, children, variant = 'primary', className = '', ...rest }: { to: string; children: ReactNode; variant?: 'primary' | 'secondary' | 'light'; className?: string }) {
  const variants = { primary: 'bg-ink text-white hover:bg-ink/90', secondary: 'bg-surface-2 text-ink hover:bg-surface-3', light: 'bg-white text-ink hover:bg-white/90' }
  return (
    <Link to={to} {...rest} className={`inline-flex h-12 items-center justify-center gap-2 rounded-pill px-6 text-[15px] font-medium transition ${variants[variant]} ${className}`}>
      {children}
    </Link>
  )
}

export function Input(props: InputHTMLAttributes<HTMLInputElement> & { invalid?: boolean }) {
  const { invalid, className = '', ...rest } = props
  return <input {...rest} className={`h-11 w-full rounded-card border px-4 text-[15px] outline-none ${invalid ? 'border-danger' : 'border-line'} focus:border-ink ${className}`} />
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement> & { invalid?: boolean }) {
  const { invalid, className = '', children, ...rest } = props
  return (
    <select {...rest} className={`h-11 w-full rounded-card border px-4 text-[15px] outline-none ${invalid ? 'border-danger' : 'border-line'} focus:border-ink ${className}`}>
      {children}
    </select>
  )
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement> & { invalid?: boolean }) {
  const { invalid, className = '', ...rest } = props
  return <textarea {...rest} className={`w-full rounded-card border px-4 py-3 text-[15px] outline-none ${invalid ? 'border-danger' : 'border-line'} focus:border-ink ${className}`} />
}

export function Field({ label, hint, error, id, className = '', children }: { label: string; hint?: string; error?: string; id?: string; className?: string; children: (p: { id?: string }) => ReactNode }) {
  return (
    <label className={`flex flex-col gap-2 ${className}`}>
      <span className="text-[14px] font-medium">{label}</span>
      {children({ id: id ? `${id}` : undefined })}
      {hint && !error && <span className="text-[13px] text-muted">{hint}</span>}
      {error && <span className="text-[13px] text-danger">{error}</span>}
    </label>
  )
}

export function SectionHeading({ eyebrow, title, body }: { eyebrow?: string; title: string; body?: string }) {
  return (
    <div className="max-w-2xl">
      {eyebrow && <p className="text-[13px] font-semibold uppercase tracking-[0.14em] text-muted">{eyebrow}</p>}
      <h2 className="mt-2 text-balance text-[32px] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-[44px]">{title}</h2>
      {body && <p className="mt-3 text-pretty text-[17px] leading-relaxed text-muted">{body}</p>}
    </div>
  )
}

export function Alert({ children }: { children: ReactNode }) {
  return <div className="rounded-card border border-danger/30 bg-danger/5 px-4 py-3 text-[14px] text-danger">{children}</div>
}

export function EmptyState({ icon, title, body, action }: { icon: ReactNode; title: string; body: string; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="text-muted">{icon}</div>
      <h2 className="mt-4 text-[24px] font-medium">{title}</h2>
      <p className="mt-2 max-w-md text-muted">{body}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  )
}

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-card border border-line">
      {items.map((it) => (
        <details key={it.q} className="group px-5 py-4">
          <summary className="flex cursor-pointer items-center justify-between gap-4 text-[16px] font-medium">
            {it.q}
            <ChevronDown className="size-4 transition group-open:rotate-180" aria-hidden />
          </summary>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">{it.a}</p>
        </details>
      ))}
    </div>
  )
}

export function Drawer({ open, onClose, children }: { open: boolean; onClose: () => void; children: ReactNode }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-surface p-6 shadow-card">{children}</div>
    </div>
  )
}
