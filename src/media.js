import { SERVICES } from './data'

/**
 * Default visuals (free-licence stock from Pexels — https://www.pexels.com/license/).
 * They are shown only until your own Cloudinary uploads exist: as soon as photos/videos
 * are uploaded from /admin, those replace these everywhere (gallery, showcase, service covers).
 * Swap the hero video by changing HERO_VIDEO (any .mp4 URL — e.g. one of your Cloudinary videos).
 */
const photo = (id) => (w = 1200) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`
const poster = (path) => (w = 1280) => `https://images.pexels.com/videos/${path}?auto=compress&cs=tinysrgb&w=${w}`
const vfile = (path) => `https://videos.pexels.com/video-files/${path}`

const P = (id, category, caption, w, h) => ({
  key: `px-${id}`, type: 'image', category, caption, width: w, height: h, thumb: photo(id), full: photo(id)(1800),
})
const V = (id, file, posterPath, category, caption) => ({
  key: `pv-${id}`, type: 'video', category, caption, width: 16, height: 9,
  src: vfile(`${id}/${file}`), thumb: poster(`${id}/${posterPath}`), poster: poster(`${id}/${posterPath}`)(1280),
})

export const HERO_VIDEO = {
  src: vfile('36545927/15496412_1280_720_50fps.mp4'),
  poster: poster('36545927/aesthetic-interior-artistic-decoration-decoration-interior-36545927.jpeg')(1600),
}

export const SURPRISE_VIDEO = V('34484887', '14612596_1280_720_24fps.mp4', '4k-background-balloon-balloon-bouquet-beautiful-butterfly-34484887.jpeg', 'surprise', 'Balloon bouquet styling')

export const STOCK_VIDEOS = [
  V('34926869', '14794500_1280_720_24fps.mp4', 'pexels-photo-34926869.jpeg', 'wedding', 'Floral wedding stage'),
  V('35222226', '14921688_1280_720_50fps.mp4', 'asian-wedding-bud-hindu-wedding-indian-tradition-35222226.jpeg', 'wedding', 'Lotus mandapam décor'),
  V('34865384', '14775478_1280_720_60fps.mp4', '4k-4k-background-4k-footage-aesthetic-34865384.jpeg', 'pooja', 'Diya & flower arrangement'),
  SURPRISE_VIDEO,
  V('36545840', '15496390_1280_720_50fps.mp4', 'aesthetic-interior-artistic-decoration-decoration-interior-36545840.jpeg', 'wedding', 'Reception stage set-up'),
  V('35300404', '14956195_1280_720_50fps.mp4', 'decoration-flower-decoration-indian-indian-tradition-35300404.jpeg', 'pooja', 'Traditional oil-lamp décor'),
  V('11122323', '11122323-hd_1280_720_25fps.mp4', 'pexels-photo-11122323.jpeg', 'photography', 'Bridal jewellery & henna'),
  V('37771539', '16020998_1280_720_50fps.mp4', 'hindu-wedding-indian-tradition-indian-wedding-south-indian-37771539.jpeg', 'ceremony', 'South Indian ritual setting'),
  V('31501490', '13430894_1280_720_60fps.mp4', 'event-marquee-wedding-31501490.jpeg', 'wedding', 'Wedding marquee décor'),
  V('7156945', '7156945-hd_1280_720_25fps.mp4', 'pexels-photo-7156945.jpeg', 'surprise', 'Birthday décor at home'),
  V('35222217', '14921665_1280_720_50fps.mp4', 'asian-wedding-hindu-wedding-indian-tradition-indian-wedding-35222217.jpeg', 'saree', 'Floral function décor'),
  V('36546022', '15496442_1280_720_50fps.mp4', 'abstract-light-aesthetic-interior-artistic-decoration-decoration-36546022.jpeg', 'wedding', 'Crystal chandelier reception'),
]

export const STOCK_PHOTOS = [
  P(13156145, 'wedding', 'Floral arch wedding stage', 8000, 5333),
  P(39820649, 'saree', 'Marigold & lantern stage', 5464, 8192),
  P(37650548, 'pooja', 'Diyas on a flower altar', 2252, 4000),
  P(16220888, 'surprise', 'Birthday dessert table', 6240, 4160),
  P(17154861, 'photography', 'Bridal look', 6960, 4640),
  P(39820645, 'saree', 'Warm drapery backdrop', 3813, 5716),
  P(33469001, 'wedding', 'Royal stage seating', 7008, 4672),
  P(38697701, 'engagement', 'Engagement trays & décor', 6240, 4160),
  P(3394219, 'surprise', 'Gold & blush balloons', 6441, 4491),
  P(11255470, 'ceremony', 'Marigold garland pillars', 3904, 6000),
  P(40971668, 'pooja', 'Diya amid fresh flowers', 6000, 4000),
  P(31307953, 'saree', 'Pink floral outdoor set-up', 7008, 4672),
  P(12426868, 'photography', 'Henna & bridal details', 6000, 4000),
  P(34389342, 'wedding', 'Floral reception stage', 6284, 4189),
  P(20626529, 'ceremony', 'Garlands on banana leaves', 6048, 4024),
  P(33485973, 'ceremony', 'Outdoor floral arrangement', 3840, 5760),
  P(16651566, 'surprise', 'Balloon dining surprise', 4160, 5200),
  P(32550174, 'haldi', 'Marigold & rose rangoli', 6000, 4000),
]

export const STOCK_MEDIA = [...STOCK_PHOTOS, ...STOCK_VIDEOS]

/** Default cover image per service (uploaded photos replace these automatically) */
export const SERVICE_COVERS = Object.fromEntries(SERVICES.map((sv) => [sv.id, sv.image]))
