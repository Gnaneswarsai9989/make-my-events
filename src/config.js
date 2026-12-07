// Central business + integration settings. Edit text here; secrets go in .env
export const BUSINESS = {
  name: 'Make My Events',
  city: 'Guntur',
  owner: 'Krishna Chaitanya',
  tagline: 'Design. Celebrate. Cherish.',
  phones: ['9966226698', '9393844444', '9396899999'], // first = main number
  whatsapp: '919966226698', // country code + number, no "+"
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

export const waLink = (text = 'Hi Make My Events! I would like to plan an event.') =>
  `https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(text)}`
