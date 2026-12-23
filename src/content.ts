export type Service = { slug: string; name: string; short: string; long: string }

export const brand = {
  name: 'Keridam Medical Centre',
  tagline: 'Skin and medical clinic, Karen, Nairobi',
  blurb: 'Medical dermatology, laser, cosmetic dermatology, analysis and support, in Karen.',
  address: 'Galleria Mall Block 3A, Langata Rd, Karen, Nairobi',
  phones: ['+254 702 952 154', '+254 757 688 262', '+254 710 688 836'],
  email: 'keridammedicalcentre@gmail.com',
  facebook: 'keridamskincare',
  instagram: 'keridam_skin_clinic',
  hours: 'Mon to Fri 8 to 17, Sat 8 to 16',
}

export const hero = {
  eyebrow: 'Karen, Nairobi',
  title: ['Skin care,', 'clear and medical.'],
  body: 'Medical dermatology, laser removal, cosmetic care, Skin Scope analysis, and support. Book a visit or call any of our three lines.',
  community: { value: '73', label: 'Google reviews' },
  stats: [
    { value: '212K', label: 'Facebook followers' },
    { value: '11.6K', label: 'Instagram followers' },
    { value: '73', label: 'Google reviews' },
  ],
}

export const services: Service[] = [
  { slug: 'medical-dermatology', name: 'Medical dermatology', short: 'Diagnosis and treatment of skin conditions.', long: 'Diagnosis and treatment of skin conditions.' },
  { slug: 'laser', name: 'Laser (hair, scar, keloid)', short: 'Laser hair, scar and keloid removal.', long: 'Laser hair, scar and keloid removal.' },
  { slug: 'cosmetic-dermatology', name: 'Cosmetic dermatology', short: 'Rejuvenation, PRP, botox, whitening.', long: 'Rejuvenation, PRP, botox, whitening.' },
  { slug: 'skin-scope', name: 'Skin Scope analysis', short: 'Skin type, tone, moisture, texture, sun damage.', long: 'Skin type, tone, moisture, texture, sun damage.' },
  { slug: 'face-massage', name: 'Face massage', short: 'Relaxing facial massage.', long: 'Relaxing facial massage.' },
  { slug: 'weight-loss', name: 'Weight loss', short: 'Weight management support.', long: 'Weight management support.' },
]

export const promises = [
  { title: 'Medical care', body: 'Skin care led by trained staff.' },
  { title: 'Clear advice', body: 'Plain explanations of your options.' },
  { title: 'Easy to reach', body: 'Three phone lines and email.' },
  { title: 'Karen location', body: 'Galleria Mall Block 3A, Langata Rd.' },
]

export const about = {
  eyebrow: 'About Keridam',
  title: 'A skin and medical clinic in Karen.',
  body: 'Keridam Medical Centre offers medical dermatology, laser, cosmetic dermatology, Skin Scope analysis, face massage and weight loss support.',
  stats: [
    { label: 'Facebook followers', value: '212K' },
    { label: 'Instagram followers', value: '11.6K' },
    { label: 'Google reviews', value: '73' },
  ],
  values: [
    { title: 'Medical first', body: 'Skin care led by trained staff.' },
    { title: 'Clear advice', body: 'Plain explanations of your options.' },
    { title: 'Easy to reach', body: 'Three phone lines and email.' },
  ],
}

export const contact = {
  title: 'Get in touch',
  body: 'Call any of our three lines, email us, or send a message.',
  details: [
    { label: 'Address', value: 'Galleria Mall Block 3A, Langata Rd, Karen, Nairobi' },
    { label: 'Phone', value: '+254 702 952 154' },
    { label: 'Phone', value: '+254 757 688 262' },
    { label: 'Phone', value: '+254 710 688 836' },
    { label: 'Email', value: 'keridammedicalcentre@gmail.com' },
    { label: 'Hours', value: 'Mon to Fri 8 to 17, Sat 8 to 16' },
    { label: 'Facebook', value: 'keridamskincare' },
    { label: 'Instagram', value: 'keridam_skin_clinic' },
  ],
  topics: ['General enquiry', 'Book a visit', 'Services', 'Other'],
  faq: [
    { q: 'Where are you located?', a: 'Galleria Mall Block 3A, Langata Rd, Karen, Nairobi.' },
    { q: 'What are your hours?', a: 'Mon to Fri 8 to 17, Sat 8 to 16.' },
    { q: 'How do I book?', a: 'Call any of our three lines or send a message.' },
  ],
}

export const footer = {
  blurb: 'Skin and medical clinic in Karen, Nairobi.',
  groups: [
    { title: 'Clinic', links: [{ label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }] },
    { title: 'Services', links: services.map((s) => ({ label: s.name, to: `/services#${s.slug}` })) },
  ],
  legal: 'Concept preview. Not the live clinic website.',
}

export const notFound = { title: 'Page not found', body: 'This page does not exist.' }

export const PHOTOS = {
  hero: '/images/hero.webp',
  about: '/images/about.webp',
  product: '/images/product.webp',
  lifestyle: '/images/lifestyle.webp',
  detail: '/images/detail.webp',
  texture: '/images/texture.webp',
  bottle: '/images/bottle.webp',
  shelf: '/images/shelf.webp',
  pour: '/images/pour.webp',
  mist: '/images/mist.webp',
  cream: '/images/cream.webp',
  serum: '/images/serum.webp',
  cleanser: '/images/cleanser.webp',
  mask: '/images/mask.webp',
  oil: '/images/oil.webp',
  balm: '/images/balm.webp',
  toner: '/images/toner.webp',
  kit: '/images/kit.webp',
}

export const products = [] as const
export const reviews = [] as const
export const articles = [] as const
export const quiz = [] as const
