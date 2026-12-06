// Categories double as Cloudinary gallery categories (admin uploads pick one of these ids)
export const CATEGORIES = [
  { id: 'surprise', label: 'Surprise Events' },
  { id: 'wedding', label: 'Weddings' },
  { id: 'saree', label: 'Saree Functions' },
  { id: 'pooja', label: 'Pooja Decors' },
  { id: 'plates', label: 'Plate Decorations' },
  { id: 'ceremony', label: 'Ceremonies' },
  { id: 'flowers', label: 'Flower Jewellery' },
]

export const SERVICES = [
  {
    id: 'surprise',
    isNew: true,
    icon: '🎁',
    title: 'Surprise Events',
    telugu: 'సర్‌ప్రైజ్ ఈవెంట్స్',
    blurb:
      'Birthday surprises, anniversary reveals, proposals and midnight celebrations — planned quietly, revealed beautifully.',
    points: ['Birthday & midnight surprises', 'Anniversary room & car decor', 'Proposal set-ups', 'Baby shower & welcome-home'],
    hue: '#e0559b',
  },
  {
    id: 'wedding',
    icon: '💍',
    title: 'Weddings',
    telugu: 'పెళ్లి వేడుకలు',
    blurb: 'Mandapams, stage décor, entrance arches and floral drapes designed around your story and tradition.',
    points: ['Mandapam & stage design', 'Pellikoothuru / Pellikoduku', 'Haldi & Mehendi', 'Reception backdrops'],
    hue: '#c9a24d',
  },
  {
    id: 'saree',
    icon: '🥻',
    title: 'Saree Function Themes',
    telugu: 'ఓణీల వేడుక అలంకారాలు',
    blurb: 'Every type of theme-based alankaram for half-saree and saree ceremonies — from royal palace to floral garden.',
    points: ['Theme-based backdrops', 'Swing (uyyala) décor', 'Photo-booth corners', 'Entrance & aisle styling'],
    hue: '#9b4dca',
  },
  {
    id: 'pooja',
    isNew: true,
    icon: '🪔',
    title: 'Pooja Decors',
    telugu: 'పూజా అలంకరణ',
    blurb: 'Serene, traditional set-ups for Vratams, Satyanarayana pooja, Gruhapravesam and festival poojas.',
    points: ['Mandapam & peetam décor', 'Flower torans & garlands', 'Diya & rangoli styling', 'Festival home décor'],
    hue: '#f0a23b',
  },
  {
    id: 'plates',
    isNew: true,
    icon: '🌸',
    title: 'Plate Decorations',
    telugu: 'పళ్లెం అలంకరణ',
    blurb: 'Hand-decorated plates for every ceremony — saree plates, sare plates, aarti thalis, seer & engagement trays.',
    points: ['Saare / seer plates', 'Aarti & haldi thalis', 'Engagement ring trays', 'Return-gift platters'],
    hue: '#e86f5a',
  },
  {
    id: 'ceremony',
    icon: '✨',
    title: 'Ceremonies',
    telugu: 'శుభకార్యాలు',
    blurb: 'Naming ceremony, cradle ceremony, annaprasana, upanayanam, housewarming — each styled with care.',
    points: ['Barasala / Naming', 'Annaprasana', 'Gruhapravesam', 'Seemantham'],
    hue: '#5a8de8',
  },
  {
    id: 'flowers',
    icon: '💐',
    title: 'Flower Jewellery',
    telugu: 'పూల నగలు',
    blurb: 'Fresh-flower jadas, haarams, bangles and hair accessories crafted for brides and ceremonies.',
    points: ['Poola jada', 'Floral haarams', 'Flower bangles & vaddanam', 'Bridal hair styling'],
    hue: '#4dbf8f',
  },
]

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

export const SURPRISE_IDEAS = [
  { t: 'Midnight Birthday', d: 'Balloon ceiling, neon name, cake table & countdown reveal' },
  { t: 'Anniversary Room', d: 'Rose-petal pathway, candles, photo wall & memory lane' },
  { t: 'Car Boot Surprise', d: 'Balloons, lights and gifts packed into the trunk' },
  { t: 'Proposal Set-up', d: '“Will you marry me” letters, floral arch & candle aisle' },
  { t: 'Baby Shower', d: 'Themed backdrop, games corner and welcome hamper' },
  { t: 'Welcome Home', d: 'Door décor, banners and balloons for loved ones' },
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
    'Make My Events is a Guntur-based event planning and decoration studio. We design and set up weddings, surprise celebrations, pooja décor, plate decorations, saree-function themes and fresh-flower jewellery — handling every detail so families can simply enjoy the day.',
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
  { n: '01', t: 'One team, every occasion', d: 'Weddings, surprises, poojas, saree functions, plates and flower jewellery — all under one roof.' },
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

export const SURPRISE_STEPS = [
  { n: '01', t: 'Tell us secretly', d: 'Share the person, occasion, date and location on WhatsApp.' },
  { n: '02', t: 'Pick the concept', d: 'Choose a set-up — balloons, candles, flowers, photo wall, cake table.' },
  { n: '03', t: 'We set it up', d: 'Our team decorates quietly while you keep them away.' },
  { n: '04', t: 'The reveal', d: 'You bring them in — we step out just before the big moment.' },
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
