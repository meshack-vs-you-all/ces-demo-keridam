import { Check } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { brand, footer, newsletter } from '../content'
import { postJson } from '../lib/api'
import { cx } from '../lib/cx'
import { Logo } from './Art'
import { Button, Container, Input } from './ui'

export function NewsletterForm({ className }: { className?: string }) {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [error, setError] = useState('')
  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setState('loading')
    try {
      await postJson('/api/newsletter', { email })
      setState('done')
    } catch (err) {
      setError((err as Error).message)
      setState('error')
    }
  }
  if (state === 'done')
    return (
      <p role="status" className={cx('flex h-12 items-center gap-2 font-medium', className)}>
        <Check className="size-5" aria-hidden /> You are on the list. First note lands next month.
      </p>
    )
  return (
    <form onSubmit={submit} noValidate className={className}>
      <div className="flex flex-col gap-2 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          Email address
        </label>
        <Input
          id="newsletter-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          invalid={state === 'error'}
          aria-invalid={state === 'error' || undefined}
          aria-describedby={state === 'error' ? 'newsletter-error' : undefined}
          onChange={(e) => {
            setEmail(e.target.value)
            if (state === 'error') setState('idle')
          }}
          className="rounded-pill px-5 sm:max-w-80"
        />
        <Button type="submit" loading={state === 'loading'}>
          Subscribe
        </Button>
      </div>
      {state === 'error' && (
        <p id="newsletter-error" className="mt-2 text-[13px] text-danger">
          {error}
        </p>
      )}
    </form>
  )
}

export function Footer() {
  return (
    <footer className="mt-24 pb-8">
      <Container>
        <div className="rounded-panel bg-surface p-8 shadow-card sm:p-12">
          <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
            <div>
              <Logo tone="solid" withName />
              <p className="mt-5 max-w-sm text-muted">{footer.blurb}</p>
              <h2 className="mt-10 text-[22px] font-medium tracking-[-0.02em]">{newsletter.title}</h2>
              <p className="mb-4 mt-1 max-w-md text-[15px] text-muted">{newsletter.body}</p>
              <NewsletterForm />
            </div>
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
              {footer.columns.map((col) => (
                <div key={col.title}>
                  <h2 className="text-[14px] font-medium text-muted">{col.title}</h2>
                  <ul className="mt-3">
                    {col.links.map((l) => (
                      <li key={l.to}>
                        <Link to={l.to} className="inline-flex min-h-10 items-center text-[15px] text-ink-2 hover:text-ink hover:underline">
                          {l.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-line pt-6 text-[13px] text-muted">
            <p>{footer.legal}</p>
            <p>{brand.email}</p>
          </div>
        </div>
      </Container>
    </footer>
  )
}
