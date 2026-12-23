import { Droplet } from 'lucide-react'

import { ButtonLink, Card, Container, EmptyState } from '../components/ui'
import { notFound } from '../content'
import { useTitle } from '../lib/title'

export function NotFound() {
  useTitle('Page not found')
  return (
    <Container className="mt-12">
      <Card className="py-10">
        <p className="text-center text-[96px] font-semibold leading-none tracking-[-0.05em] text-faint sm:text-[160px]" aria-hidden>
          404
        </p>
        <EmptyState
          icon={<Droplet aria-hidden />}
          title={notFound.title}
          body={notFound.body}
          action={
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink to="/">Home</ButtonLink>
              <ButtonLink to="/contact" variant="secondary">
                Contact us
              </ButtonLink>
            </div>
          }
        />
      </Card>
    </Container>
  )
}
