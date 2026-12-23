import { Hono } from 'hono'

type Env = { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const str = (v: unknown, max = 500) => (typeof v === 'string' ? v.trim().slice(0, max) : '')

async function body(c: { req: { json: <T>() => Promise<T> } }): Promise<Record<string, unknown> | null> {
  const data = await c.req.json<unknown>().catch(() => null)
  return data && typeof data === 'object' && !Array.isArray(data) ? (data as Record<string, unknown>) : null
}

app.get('/api/health', (c) => c.json({ ok: true }))

app.post('/api/contact', async (c) => {
  const b = await body(c)
  if (!b) return c.json({ error: 'Send the message as JSON.' }, 400)
  const fields: Record<string, string> = {}
  if (str(b.name).length < 2) fields.name = 'Tell us your name.'
  if (!EMAIL.test(str(b.email))) fields.email = 'Enter a valid email address.'
  if (!str(b.topic)) fields.topic = 'Choose a topic.'
  if (str(b.message, 4000).length < 10) fields.message = 'Write at least 10 characters.'
  if (Object.keys(fields).length) return c.json({ error: 'Check the highlighted fields.', fields }, 422)
  return c.json({ ok: true, ticket: `T-${Math.floor(10000 + Math.random() * 89999)}` }, 201)
})

app.post('/api/newsletter', async (c) => {
  const b = await body(c)
  if (!b || !EMAIL.test(str(b.email))) return c.json({ error: 'Enter a valid email address.', fields: { email: 'Enter a valid email address.' } }, 422)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'Not found' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
