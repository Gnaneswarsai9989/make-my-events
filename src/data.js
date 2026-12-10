import { SERVICE_PHOTOS, cldUrl } from './servicePhotos'

// Categories double as Cloudinary gallery categories (admin uploads pick one of these ids)
const px = (id) => (w = 900) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`
const pv = (path) => (w = 900) => `https://images.pexels.com/videos/${path}?auto=compress&cs=tinysrgb&w=${w}`

/**
 * Services — also used as the gallery/upload categories (admin uploads pick one of these ids).
 * `image` is the default cover; the newest uploaded photo of a category replaces it automatically.
 * `featured: true` services appear in the stacked 3D cards on the home page.
 */
const SERVICE_LIST = [
  { id: 'wedding', icon: '💍', title: 'Wedding Décor', tag: 'Signature', featured: true, image: px(13156145),
    blurb: 'Mandapams, stage backdrops, entrance arches and floral drapes designed around your story and traditions.' },
  { id: 'reception', icon: '🥂', title: 'Reception Styling', tag: 'Grandeur', featured: true, image: px(19439930),
    blurb: 'Elegant reception stages, lighting and guest spaces that set the tone for an unforgettable evening.' },
  { id: 'sangeeth', icon: '🎶', title: 'Sangeet Nights', tag: 'Celebration', featured: true, image: px(33914531),
    blurb: 'Vibrant stages, dance floors and lighting for a night of music, dance and family fun.' },
  { id: 'canopy', icon: '⛺', title: 'Canopy & Drapes', tag: 'Ambience', image: px(33485973),
    blurb: 'Floral canopies and draped mandap ceilings that frame every ritual beautifully.' },
  { id: 'birthday', icon: '🎂', title: 'Birthday Celebrations', tag: 'Joy', image: px(16220888),
    blurb: 'Themed birthday set-ups — balloon décor, cake tables, backdrops and photo corners.' },
  { id: 'haldi', icon: '🌼', title: 'Haldi Ceremonies', tag: 'Tradition', featured: true, image: px(37331187),
    blurb: 'Sunny marigold-and-yellow set-ups with swings, props and playful photo spots.' },
  { id: 'babyshower', icon: '🍼', title: 'Baby Showers', tag: 'Tender', image: px(32355099),
    blurb: 'Soft, joyful décor for seemantham and baby showers — themed backdrops and games corners.' },
  { id: 'saree', icon: '🥻', title: 'Half-Saree Ceremonies', tag: 'Heritage', featured: true, image: px(39820649),
    blurb: 'Theme-based alankaram for half-saree and saree ceremonies — from royal palace to floral garden.' },
  { id: 'pooja', icon: '🪔', title: 'Pooja & Vratham Décor', tag: 'Devotion', image: px(37650548),
    blurb: 'Serene traditional set-ups for vratams, gruhapravesam and festival poojas.' },
  { id: 'surprise', icon: '🎁', title: 'Surprise Experiences', tag: 'Secret', image: px(3394219),
    blurb: 'Birthday, anniversary and proposal surprises — planned quietly, revealed beautifully.' },
  { id: 'ceremony', icon: '✨', title: 'Family Ceremonies', tag: 'Every Occasion', image: px(11255470),
    blurb: 'Naming, cradle, annaprasana, upanayanam and more — each ceremony styled with care.' },
  { id: 'corporate', icon: '🏢', title: 'Corporate & Brand Events', tag: 'Custom Installations', featured: true, image: pv('4286576/pexels-photo-4286576.jpeg'),
    blurb: 'Launches, conferences and brand events with custom stage builds and installations.' },
  { id: 'royal', icon: '👑', title: 'Grand Entrances', tag: 'Royal Arrival', featured: true, image: px(26559592),
    blurb: 'Show-stopping bride and groom entries — floral pathways, effects and grand reveals.' },
  { id: 'catering', icon: '🍽️', title: 'Catering & Live Counters', tag: 'Taste', image: px(38697701),
    blurb: 'Delicious menus and elegant food presentation arranged for your guests.' },
  { id: 'photography', icon: '📸', title: 'Photo & Film', tag: 'Memories', image: px(28941551),
    blurb: 'Candid and traditional photography that captures every moment of your celebration.' },
  { id: 'engagement', icon: '💞', title: 'Engagement Ceremonies', tag: 'Promise', image: px(38147801),
    blurb: 'Ring ceremony stages, decorated trays and intimate floral set-ups for your engagement.' },
  { id: 'beach', icon: '🌊', title: 'Beach & Destination Parties', tag: 'Destination', image: px(39797459),
    blurb: 'Seaside celebrations with breezy floral décor, lights and lounge seating.' },
]

// use your own Cloudinary photos as each service's cover + reel (stock image only as a fallback)
export const SERVICES = SERVICE_LIST.map((s) => {
  const ids = SERVICE_PHOTOS[s.id] || []
  return ids.length ? { ...s, image: (w) => cldUrl(ids[0], w), photos: ids } : { ...s, photos: [] }
})

export const CATEGORIES = SERVICES.map((s) => ({ id: s.id, label: s.title }))

export const SAREE_THEMES = [
  { name: 'Royal Palace', mood: 'Gold drapes, chandeliers and grand pillars', colors: ['#3b0f4f', '#c9a24d', '#f6e7c1'] },
  { name: 'Floral Garden', mood: 'Fresh blooms, pastel arches and fairy lights', colors: ['#f7c6d0', '#9fd8b4', '#fff4e6'] },
  { name: 'Temple Tradition', mood: 'Banana leaves, marigolds, brass and kolam', colors: ['#f59e0b', '#15803d', '#7c2d12'] },
  { name: 'Peacock Dream', mood: 'Teal, emerald and feather-inspired backdrops', colors: ['#0f766e', '#1e3a8a', '#a3e635'] },
  { name: 'Pastel Boho', mood: 'Pampas, macramé and soft neutral tones', colors: ['#e7d7c9', '#c8a2c8', '#f5f5dc'] },
  { name: 'Lotus Serenity', mood: 'Lotus motifs, water urli and soft pinks', colors: ['#ec4899', '#fdf2f8', '#65a30d'] },
  { name: 'Mughal Night', mood: 'Arches, lanterns and jewel-toned fabrics', colors: ['#7f1d1d', '#d4a857', '#1e1b4b'] },
  { name: 'Butterfly Fairy', mood: 'Whimsical butterflies, swings and blush tones', colors: ['#f9a8d4', '#c4b5fd', '#fef3c7'] },
]

export const PROCESS = [
  { n: '01', t: 'Connect', d: 'Call or WhatsApp us with your date, venue and idea.' },
  { n: '02', t: 'Design', d: 'We share themes, colours and a mood board for your approval.' },
  { n: '03', t: 'Craft', d: 'Our team sources flowers, props and builds every detail.' },
  { n: '04', t: 'Celebrate', d: 'We set up on time — you simply enjoy the moment.' },
]

export const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label || 'Event'

/* ───────── Extra site content (edit freely) ───────── */

export const ABOUT = {
  intro:
    'Make My Events is a Guntur-based event planning and decoration studio. From weddings, receptions and sangeeth nights to haldi, saree functions, poojas, corporate events and beach parties — we design, decorate and deliver every detail so families can simply enjoy the day.',
  story: [
    'Every celebration in our culture carries meaning — the colours, the flowers, the rituals and the people gathered around them. We started Make My Events to give those moments the care and design they deserve.',
    'From a quiet midnight birthday surprise to a full wedding mandapam, our team plans the concept, sources fresh flowers and props, builds the set-up on site and clears up afterwards. You share the idea; we deliver the experience.',
  ],
  mission: 'To turn every family occasion into a beautifully designed, stress-free memory — on time, on budget and true to tradition.',
}

export const VALUES = [
  { icon: '✦', t: 'Design-led', d: 'Every set-up starts with a mood board — colours, florals and props chosen to fit your story.' },
  { icon: '❀', t: 'Fresh & fine materials', d: 'Fresh flowers, quality fabrics and well-kept props, so décor looks as good in person as in photos.' },
  { icon: '◷', t: 'On-time set-up', d: 'We arrive early, finish before guests do and coordinate with your venue and photographer.' },
  { icon: '♡', t: 'Personal attention', d: 'One point of contact on WhatsApp from first idea to final clean-up.' },
]

export const WHY_US = [
  { n: '01', t: 'One team, every occasion', d: 'Décor, royal entries, catering and photography — 17 services under one roof.' },
  { n: '02', t: 'Custom, never copy-paste', d: 'Themes are adapted to your venue, budget and family traditions.' },
  { n: '03', t: 'Transparent planning', d: 'Clear quotes and a shared plan before work begins — no surprises except the ones you ordered.' },
  { n: '04', t: 'Local expertise', d: 'Based in Guntur, we know local venues, vendors and the rituals that matter.' },
]

export const THEME_INCLUDES = [
  { t: 'Stage backdrop', d: 'Themed main backdrop with drapes, florals and lighting.' },
  { t: 'Swing (uyyala) décor', d: 'Floral or themed swing for the ceremony rituals.' },
  { t: 'Entrance & aisle', d: 'Welcome arch, name board and pathway styling.' },
  { t: 'Photo corners', d: 'Selfie and family photo spots matched to the theme.' },
  { t: 'Ritual plates', d: 'Decorated saare / seer plates and aarti thalis on request.' },
  { t: 'Flower jewellery', d: 'Fresh-flower jada and haarams for the guest of honour.' },
]

export const FAQS = [
  { q: 'How early should we book?', a: 'For weddings and saree functions, booking a few weeks ahead gives the most flexibility on themes and flowers. Surprise and pooja set-ups can often be arranged at shorter notice — message us with your date to check availability.' },
  { q: 'Do you work outside Guntur?', a: 'We are based in Guntur and regularly work across the city. For events in nearby towns, share the location and we will confirm travel and set-up arrangements.' },
  { q: 'How is pricing decided?', a: 'Pricing depends on the theme, size of the set-up, flowers and venue. Share your idea and budget on WhatsApp and we will suggest options and send a clear quote.' },
  { q: 'Can you match a theme or photo we have seen?', a: 'Yes. Send us reference photos and we will adapt the design to your venue, colours and budget.' },
  { q: 'Do you handle set-up and clean-up?', a: 'Yes — our team sets up before the event and clears the décor afterwards, coordinating timings with your venue.' },
  { q: 'Can surprises be arranged at home or in a hotel room?', a: 'Yes. We regularly decorate homes, hotel rooms, terraces and even car boots for surprise celebrations.' },
]

/**
 * Real client reviews. The Testimonials section stays hidden while this list is empty.
 * Add only genuine reviews you have permission to publish, e.g.:
 * { name: 'Client name', event: 'Saree function, Guntur', text: 'What they said…' },
 */
export const TESTIMONIALS = []
