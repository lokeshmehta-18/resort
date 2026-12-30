// Cloudinary .heic files can't be rendered by browsers — serve them as JPEG
// by injecting the f_jpg format flag after /upload/.
const cdn = (url) =>
  url.includes('.heic') ? url.replace('/upload/', '/upload/f_jpg/') : url

const img = (...paths) => paths.map(cdn)

export const ROOMS = [
  {
    id: '101',
    name: 'The Golden Orchid',
    tier: 'Family Suite',
    guests: '2 Guests',
    size: '52 m²',
    price: '₹18,500',
    desc: 'A sun-drenched retreat with a private balcony overlooking the infinity edge.',
    view: 'Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798649522/WhatsApp_Image_2026-12-30_at_10.14.30_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798649541/WhatsApp_Image_2026-12-30_at_10.14.31_PM_2.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798649543/WhatsApp_Image_2026-12-30_at_10.14.31_PM_1.jpg',
    ),
  },
  {
    id: '102',
    name: 'The Royal Petal',
    tier: 'Superior Suites',
    guests: '2 Guests',
    size: '55 m²',
    price: '₹19,900',
    desc: 'Champagne-toned interiors, a deep soaking tub and garden-facing windows.',
    view: 'Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798649772/WhatsApp_Image_2026-12-30_at_10.24.18_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798649772/WhatsApp_Image_2026-12-30_at_10.24.19_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798649772/WhatsApp_Image_2026-12-30_at_10.24.18_PM_1.jpg',
    ),
  },
  {
    id: '103',
    name: 'The Silk Blossom',
    tier: 'Superior Suites',
    guests: '3 Guests',
    size: '58 m²',
    price: '₹21,400',
    desc: 'A generous suite with a separate reading nook and rainfall shower.',
    view: 'Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798649936/WhatsApp_Image_2026-12-30_at_10.28.15_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798649936/WhatsApp_Image_2026-12-30_at_10.28.16_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798649936/WhatsApp_Image_2026-12-30_at_10.28.15_PM_1.jpg',
    ),
  },
  {
    id: '201',
    name: 'The Emerald Vista',
    tier: 'Deluxe Room',
    guests: '3 Guests',
    size: '68 m²',
    price: '₹28,900',
    desc: 'Floor-to-ceiling glass framing the lagoon, with a private terrace lounge.',
    view: 'Non-Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650126/WhatsApp_Image_2026-12-30_at_10.31.20_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650125/WhatsApp_Image_2026-12-30_at_10.31.20_PM_1.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650125/WhatsApp_Image_2026-12-30_at_10.31.20_PM_2.jpg',
    ),
  },
  {
    id: '202',
    name: 'The Amethyst Hour',
    tier: 'Deluxe Room',
    guests: '3 Guests',
    size: '66 m²',
    price: '₹28,900',
    desc: 'Dusky plum accents, ambient candlelight and a marble-clad ensuite.',
    view: 'Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650270/WhatsApp_Image_2026-12-30_at_10.33.45_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650269/WhatsApp_Image_2026-12-30_at_10.33.45_PM_1.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650269/WhatsApp_Image_2026-12-30_at_10.33.45_PM_2.jpg',
    ),
  },
  {
    id: '203',
    name: 'The Celadon Dream',
    tier: 'Deluxe Room',
    guests: '4 Guests',
    size: '72 m²',
    price: '₹31,500',
    desc: 'A serene green-toned sanctuary with a daybed and garden outlook.',
    view: 'Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650419/WhatsApp_Image_2026-12-30_at_10.36.14_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650417/WhatsApp_Image_2026-12-30_at_10.36.14_PM_1.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650416/WhatsApp_Image_2026-12-30_at_10.36.14_PM_2.jpg',
    ),
  },
  {
    id: '204',
    name: 'The Rose Quartz',
    tier: 'Deluxe Room',
    guests: '3 Guests',
    size: '69 m²',
    price: '₹30,200',
    desc: 'Soft rose marble, sheer drapery and a private balcony for sunset rituals.',
    view: 'Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650543/WhatsApp_Image_2026-12-30_at_10.38.22_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650544/WhatsApp_Image_2026-12-30_at_10.38.22_PM_1.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650543/WhatsApp_Image_2026-12-30_at_10.38.23_PM.jpg',
    ),
  },
  {
    id: '205',
    name: 'The Ivory Crescent',
    tier: 'Deluxe Room',
    guests: '3 Guests',
    size: '70 m²',
    price: '₹31,500',
    desc: 'A crescent-shaped reading alcove beneath a vaulted, hand-painted ceiling.',
    view: 'Non-Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650670/WhatsApp_Image_2026-12-30_at_10.40.39_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650669/WhatsApp_Image_2026-12-30_at_10.40.39_PM_1.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650671/WhatsApp_Image_2026-12-30_at_10.40.40_PM.jpg',
    ),
  },
  {
    id: '301',
    name: 'The Gilded Sanctuary',
    tier: 'Premium Room',
    guests: '4 Guests',
    size: '94 m²',
    price: '₹48,000',
    desc: 'A penthouse-level royal suite with a private plunge pool and 360° views.',
    view: 'Non-Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650823/WhatsApp_Image_2026-12-30_at_10.42.59_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650822/WhatsApp_Image_2026-12-30_at_10.42.59_PM_1.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798650824/WhatsApp_Image_2026-12-30_at_10.42.59_PM_2.jpg',
    ),
  },
  {
    id: '302',
    name: 'The Saffron Regent',
    tier: 'Premium Room',
    guests: '4 Guests',
    size: '96 m²',
    price: '₹52,000',
    desc: 'Warm saffron tones, a double-height living room and personal butler.',
    view: 'Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798651049/WhatsApp_Image_2026-12-30_at_10.46.16_PM_1.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798651050/WhatsApp_Image_2026-12-30_at_10.46.16_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798651050/WhatsApp_Image_2026-12-30_at_10.46.17_PM.jpg',
    ),
  },
  {
    id: '303',
    name: 'The Imperial Petal',
    tier: 'Premium Room',
    guests: '4 Guests',
    size: '110 m²',
    price: '₹68,000',
    desc: 'Our crown jewel — a private terrace, champagne bar and dedicated chef.',
    view: 'Mountain View',
    photos: img(
      'https://res.cloudinary.com/oregalqa/image/upload/v1798651192/WhatsApp_Image_2026-12-30_at_10.49.12_PM.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798651191/WhatsApp_Image_2026-12-30_at_10.49.12_PM_1.jpg',
      'https://res.cloudinary.com/oregalqa/image/upload/v1798651190/WhatsApp_Image_2026-12-30_at_10.49.12_PM_2.jpg',
    ),
  },
]

// Cloudinary can transcode the .mov to MP4 on the fly via the f_mp4 flag —
// .mov files often fail to play in Chrome/Firefox/Android otherwise.
export const HERO_VIDEO_MP4 =
  'https://res.cloudinary.com/oregalqa/video/upload/f_mp4/v1795940412/IMG_0261.mov'
export const HERO_VIDEO_MOV =
  'https://res.cloudinary.com/oregalqa/video/upload/v1795940412/IMG_0261.mov'

export const WELCOME_PHOTO =
  'https://res.cloudinary.com/oregalqa/image/upload/v1795942037/IMG_1426.jpg'

export const GALLERY_PHOTOS = img(
  'https://res.cloudinary.com/oregalqa/image/upload/v1795942037/IMG_1426.jpg',
  'https://res.cloudinary.com/oregalqa/image/upload/v1795942083/IMG_1429.jpg',
)
