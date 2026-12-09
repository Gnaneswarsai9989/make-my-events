// Central business + integration settings. Edit text here; secrets go in .env
export const BUSINESS = {
  name: 'Make My Events',
  city: 'Guntur',
  owner: 'Krishna Chaitanya',
  tagline: 'Design. Celebrate. Cherish.',
  phones: ['9966226698', '9393844444', '9396899999'], // first = main number
  callPhones: ['9966226698', '9393844444'], // shown on every Call button
  whatsapp: '919966226698', // country code + number, no "+"
  whatsapps: ['9966226698', '9393844444'], // shown on the floating WhatsApp buttons
  instagram: 'https://www.instagram.com/makemyeventsguntur/',
  instagramHandle: '@makemyeventsguntur',
  area: 'Guntur, Andhra Pradesh',
}

export const CLOUDINARY = {
  cloudName: import.meta.env.VITE_CLOUDINARY_CLOUD_NAME || '',
  uploadPreset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET || '',
  galleryTag: 'mme_gallery', // every uploaded image gets this tag
  folder: 'makemyevents',
}

// The admin password is checked on the server (/api/login) — set ADMIN_PASSWORD (no VITE_ prefix) in .env / Vercel.

export const isCloudinaryReady = () =>
  CLOUDINARY.cloudName && CLOUDINARY.cloudName !== 'your_cloud_name'

export const waLink = (text = 'Hi Make My Events! I would like to plan an event.', number = BUSINESS.whatsapp) =>
  `https://wa.me/${number.length === 10 ? '91' + number : number}?text=${encodeURIComponent(text)}`

/** 9966226698 -> 99662 26698 */
export const fmtPhone = (p) => p.replace(/(\d{5})(\d{5})/, '$1 $2')
