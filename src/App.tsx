import { MotionConfig } from 'motion/react'
import { useEffect, type ReactNode } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router'

import { Footer } from './components/Chrome'
import { Nav } from './components/Nav'
import { Container } from './components/ui'
import { About } from './pages/About'
import { Contact } from './pages/Contact'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

/** Inner pages: the header sits on the page instead of the hero photo. */
function Page({ children }: { children: ReactNode }) {
  return (
    <>
      <Container className="pt-5 sm:pt-8">
        <Nav tone="solid" />
      </Container>
      <main id="main" className="animate-rise">
        {children}
      </main>
    </>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <MotionConfig reducedMotion="user">
        <ScrollToTop />
        <div role="note" className="bg-ink px-4 py-2 text-center text-[13px] font-medium text-white">
          Concept preview — not the live Keridam Medical Centre website. Stand-in images and copy for review only.
        </div>
        <a href="#main" className="sr-only z-[70] rounded-pill bg-ink px-5 py-3 text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4">
          Skip to content
        </a>
        <Routes>
          <Route
            index
            element={
              <main id="main">
                <Home />
              </main>
            }
          />
          <Route path="contact" element={<Page><Contact /></Page>} />
          <Route path="about" element={<Page><About /></Page>} />
          <Route path="*" element={<Page><NotFound /></Page>} />
        </Routes>
        <Footer />
      </MotionConfig>
    </BrowserRouter>
  )
}
