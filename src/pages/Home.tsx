import { ArrowRight, Phone, Sparkles } from 'lucide-react'
import { motion } from 'motion/react'
import { Link } from 'react-router'

import { AvatarStack, HeroArt, Photo } from '../components/Art'
import { Nav } from '../components/Nav'
import { ButtonLink, Card, Container, SectionHeading } from '../components/ui'
import { hero, PHOTOS, services } from '../content'
import { useTitle } from '../lib/title'

const ease = [0.22, 1, 0.36, 1] as const
const rise = (delay: number) => ({ initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.8, delay, ease } })

export function Home() {
  useTitle()
  return (
    <>
      <Hero />
      <Services />
      <WhyUs />
      <SocialProof />
      <Visit />
    </>
  )
}

function Hero() {
  return (
    <div className="px-3 pt-3 sm:px-6 sm:pt-6">
      <section aria-labelledby="hero-title" className="hero-wall on-dark relative mx-auto flex max-w-[1520px] flex-col overflow-hidden rounded-[32px] p-5 shadow-hero sm:rounded-hero sm:p-8 lg:h-[calc(100svh-48px)] lg:max-h-[940px] lg:min-h-[780px] lg:p-10 xl:px-12">
        <Nav tone="overlay" />

        {PHOTOS.hero ? (
          <motion.div initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.4, ease }} className="relative order-2 -mx-1 mt-6 h-[360px] overflow-hidden rounded-[26px] sm:h-[440px] lg:absolute lg:inset-0 lg:mx-0 lg:mt-0 lg:h-auto lg:rounded-none">
            <Photo src={PHOTOS.hero} eager position="62% center" className="max-lg:object-[72%_center]" />
            <div aria-hidden className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgb(58_48_42/0.5)_0%,rgb(58_48_42/0.34)_30%,rgb(58_48_42/0)_46%,rgb(58_48_42/0)_70%,rgb(58_48_42/0.42)_84%,rgb(58_48_42/0.55)_100%)] lg:block" />
            <span className="absolute bottom-3 right-3 z-10 rounded-pill bg-black/50 px-3 py-1 text-[12px] font-medium text-white backdrop-blur">Stand-in image</span>
          </motion.div>
        ) : (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, ease }} className="relative order-2 mx-auto -mb-5 mt-2 h-[360px] w-full max-w-[420px] sm:h-[440px] lg:absolute lg:bottom-0 lg:left-[56%] lg:mb-0 lg:h-[88%] lg:w-[36%] lg:max-w-none lg:-translate-x-1/2 xl:left-[49%] xl:h-[92%] xl:w-[44%]">
            <HeroArt className="h-full w-full" />
          </motion.div>
        )}

        <div className="relative z-10 order-1 mt-10 max-w-[560px] lg:mt-[72px] lg:max-w-[400px] xl:max-w-[560px]">
          <p className="mb-4 text-[14px] font-medium text-white/80">{hero.eyebrow}</p>
          <motion.h1 id="hero-title" {...rise(0.1)} className="text-balance text-[44px] font-semibold leading-[0.98] tracking-[-0.045em] text-white sm:text-[64px] lg:text-[56px] xl:text-[72px]">
            {hero.title[0]}
            <br />
            {hero.title[1]}
          </motion.h1>
          <motion.p {...rise(0.22)} className="mt-6 max-w-[440px] text-pretty text-[17px] leading-[1.45] text-white lg:max-w-[340px] xl:max-w-[390px]">
            {hero.body}
          </motion.p>
          <motion.div {...rise(0.32)} className="mt-7 flex flex-wrap gap-3">
            <ButtonLink to="/contact" variant="light">
              Book a visit <ArrowRight aria-hidden />
            </ButtonLink>
            <a href="tel:+254702952154" className="inline-flex h-12 items-center gap-2 rounded-pill border border-white/30 px-6 text-[15px] font-medium text-white hover:bg-white/10">
              <Phone className="size-4" aria-hidden /> Call now
            </a>
          </motion.div>
        </div>

        <motion.div {...rise(0.4)} className="relative z-10 order-3 mt-8 flex flex-wrap items-end justify-between gap-6 lg:absolute lg:right-10 lg:top-[118px] lg:mt-0 lg:w-[200px] lg:flex-col lg:items-start xl:right-12">
          <div className="flex flex-col items-center lg:ml-4 lg:max-xl:hidden">
            <AvatarStack size={54} />
            <p className="mt-2 text-[34px] font-semibold tracking-[-0.03em] text-white tabular-nums">{hero.community.value}</p>
            <p className="text-[13px] text-white/70">{hero.community.label}</p>
          </div>
        </motion.div>
      </section>
    </div>
  )
}

function Services() {
  return (
    <div id="services">
      <Container className="mt-20">
      <SectionHeading eyebrow="Services" title="What we do" body="Medical and cosmetic skin care, laser, analysis and support." />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <li key={s.slug} id={s.slug}>
            <Card className="flex h-full flex-col p-6">
              <h3 className="text-[20px] font-medium tracking-[-0.02em]">{s.name}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.short}</p>
            </Card>
          </li>
        ))}
      </ul>
      </Container>
    </div>
  )
}

function WhyUs() {
  return (
    <Container className="mt-24">
      <SectionHeading eyebrow="Why Keridam" title="Clear, medical, easy to reach" />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { title: 'Medical care', body: 'Skin care led by trained staff.' },
          { title: 'Clear advice', body: 'Plain explanations of your options.' },
          { title: 'Easy to reach', body: 'Three phone lines and email.' },
          { title: 'Karen location', body: 'Galleria Mall Block 3A, Langata Rd.' },
        ].map((p, i) => (
          <li key={p.title} className="rounded-card border border-line-strong/60 p-6">
            <span className="text-[13px] font-medium tabular-nums text-muted">0{i + 1}</span>
            <h3 className="mt-6 text-[20px] font-medium tracking-[-0.02em]">{p.title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-muted">{p.body}</p>
          </li>
        ))}
      </ul>
    </Container>
  )
}

function SocialProof() {
  return (
    <Container className="mt-24">
      <Card className="p-8 sm:p-12">
        <SectionHeading eyebrow="Social proof" title="Trusted by patients" body="About 212K followers on Facebook, 11.6K on Instagram and 73 Google reviews." />
        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {hero.stats.map((s) => (
            <div key={s.label} className="rounded-card bg-surface-2 p-6 text-center">
              <p className="text-[40px] font-semibold tracking-[-0.04em] tabular-nums">{s.value}</p>
              <p className="mt-1 text-[14px] text-muted">{s.label}</p>
            </div>
          ))}
        </div>
      </Card>
    </Container>
  )
}

function Visit() {
  return (
    <Container className="mt-24">
      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="p-8 sm:p-12">
          <p className="text-[14px] font-medium text-muted">Visit us</p>
          <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-[40px]">Galleria Mall Block 3A, Langata Rd, Karen, Nairobi</h2>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">Mon to Fri 8am to 5pm. Sat 8am to 4pm.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ButtonLink to="/contact" variant="primary">
              Send a message <ArrowRight aria-hidden />
            </ButtonLink>
            <a href="tel:+254702952154" className="inline-flex h-12 items-center gap-2 rounded-pill border border-line-strong bg-surface px-6 text-[15px] font-medium text-ink hover:border-ink">
              <Phone className="size-4" aria-hidden /> Call
            </a>
          </div>
        </Card>
        <Card className="wall-calm on-dark flex flex-col justify-between p-8 text-white sm:p-12">
          <div>
            <p className="flex items-center gap-2 text-[14px] font-medium">
              <Sparkles className="size-4" aria-hidden /> Concept preview
            </p>
            <h2 className="mt-3 text-balance text-[30px] font-semibold leading-[1.02] tracking-[-0.03em] sm:text-[40px]">Not the live clinic website</h2>
            <p className="mt-4 text-pretty text-[17px] leading-relaxed text-white/80">This is a design concept. Stand-in images and copy for review only.</p>
          </div>
          <Link to="/about" className="mt-6 inline-flex items-center gap-2 text-[15px] font-medium text-white hover:underline">
            About the centre <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Card>
      </div>
    </Container>
  )
}
