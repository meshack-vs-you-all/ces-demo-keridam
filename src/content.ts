// All copy for the Keridam Medical Centre concept site lives here.
// No prices, no invented doctors, awards or cures. Verified facts only.

export const brand = {
  name: 'Keridam Medical Centre',
  tagline: 'Skin and medical care in Karen, Nairobi',
  email: 'keridammedicalcentre@gmail.com',
  phone: '+254 702 952 154',
  phones: ['+254 702 952 154', '+254 757 688 262', '+254 710 688 836'],
  address: 'Galleria Mall Block 3A, Langata Rd, Karen, Nairobi',
  hours: 'Mon to Fri 8am to 5pm, Sat 8am to 4pm',
  facebook: 'keridamskincare',
  instagram: 'keridam_skin_clinic',
}

export const PHOTOS: { hero?: string; about?: string; avatars: string[]; products: Record<string, string | undefined> } = {
  hero: '/images/hero.webp',
  about: '/images/about.webp',
  avatars: [1, 2, 3, 4].map((n) => `/images/avatar-${n}.webp`),
  products: {},
}

export const nav = [
  { label: 'Services', to: '/#services' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

export const hero = {
  eyebrow: 'Skin and medical clinic, Karen, Nairobi',
  title: ['Skin care,', 'done properly.'],
  body: 'Medical dermatology, laser, cosmetic treatments and Skin Scope analysis. Book a visit or call the centre.',
  community: { value: '73', label: 'Google reviews' },
  stats: [
    { value: '212K', label: 'Facebook followers' },
    { value: '11.6K', label: 'Instagram followers' },
    { value: '73', label: 'Google reviews' },
  ],
}

export interface Service {
  slug: string
  name: string
  short: string
}

export const services: Service[] = [
  { slug: 'medical-dermatology', name: 'Medical dermatology', short: 'Diagnosis and treatment of skin conditions.' },
  { slug: 'laser', name: 'Laser treatment', short: 'Hair removal, and scar and keloid removal.' },
  { slug: 'cosmetic-dermatology', name: 'Cosmetic dermatology', short: 'Rejuvenation, PRP, botox and whitening.' },
  { slug: 'skin-scope', name: 'Skin Scope analysis', short: 'Skin type, tone, moisture, texture and sun damage.' },
  { slug: 'face-massage', name: 'Face massage', short: 'Relaxation and facial care.' },
  { slug: 'weight-loss', name: 'Weight loss', short: 'Supervised weight loss support.' },
]

export const about = {
  eyebrow: 'About the centre',
  title: 'A skin and medical clinic in Karen',
  body: 'Keridam Medical Centre is a skin and medical clinic in Karen, Nairobi. We offer medical dermatology, laser treatment, cosmetic dermatology, Skin Scope analysis, face massage and weight loss support.',
  stats: [
    { value: '6', label: 'service areas' },
    { value: '73', label: 'Google reviews' },
    { value: '2', label: 'social channels' },
  ],
  values: [
    { title: 'Clear advice', body: 'Plain explanations of your skin and the options open to you.' },
    { title: 'Medical care', body: 'Skin care led by trained staff, not sales talk.' },
    { title: 'Easy to reach', body: 'Call any of our three lines or send a message.' },
  ],
}

export const contact = {
  title: 'Get in touch',
  body: 'Call any of our lines, send a message, or visit us at Galleria Mall.',
  topics: ['Appointment', 'Skin concern', 'Laser treatment', 'Cosmetic treatment', 'Skin Scope analysis', 'Other'],
  details: [
    { label: 'Phone 1', value: '+254 702 952 154' },
    { label: 'Phone 2', value: '+254 757 688 262' },
    { label: 'Phone 3', value: '+254 710 688 836' },
    { label: 'Email', value: 'keridammedicalcentre@gmail.com' },
    { label: 'Address', value: 'Galleria Mall Block 3A, Langata Rd, Karen, Nairobi' },
    { label: 'Hours', value: 'Mon to Fri 8am to 5pm, Sat 8am to 4pm' },
    { label: 'Facebook', value: 'keridamskincare' },
    { label: 'Instagram', value: 'keridam_skin_clinic' },
  ],
  faq: [
    { q: 'Where are you located?', a: 'Galleria Mall Block 3A, Langata Rd, Karen, Nairobi.' },
    { q: 'What are your opening hours?', a: 'Monday to Friday 8am to 5pm, Saturday 8am to 4pm.' },
    { q: 'Do you take walk-ins?', a: 'Call ahead to book a time. Walk-ins depend on availability.' },
    { q: 'Do you list prices online?', a: 'Prices are given during consultation. We do not publish price lists.' },
  ],
}

export const footer = {
  blurb: 'Skin and medical clinic in Karen, Nairobi. Concept preview only.',
  columns: [
    { title: 'Clinic', links: [{ label: 'Services', to: '/#services' }, { label: 'About', to: '/about' }, { label: 'Contact', to: '/contact' }] },
    { title: 'Reach us', links: [{ label: 'Call +254 702 952 154', to: 'tel:+254702952154' }, { label: 'Email', to: 'mailto:keridammedicalcentre@gmail.com' }] },
    { title: 'Concept', links: [{ label: 'Stand-in images', to: '/' }] },
  ],
  legal: 'Concept preview. Not the live Keridam Medical Centre website. No prices or medical claims.',
}

export const newsletter = {
  title: 'Stay in touch',
  body: 'Ask us about services and booking. No spam.',
}

export const notFound = {
  title: 'Page not found',
  body: 'Try the home page, services or contact.',
}

export const promises = [
  { title: 'Medical care', body: 'Skin care led by trained staff.' },
  { title: 'Clear advice', body: 'Plain explanations of your options.' },
  { title: 'Easy to reach', body: 'Three phone lines and email.' },
  { title: 'Karen location', body: 'Galleria Mall Block 3A, Langata Rd.' },
]
