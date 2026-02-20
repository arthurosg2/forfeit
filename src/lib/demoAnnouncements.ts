import type { AnnouncementItem } from '@/components/AnnouncementBanner'

// Imagens dos jogos e banners 4K para carrossel de anúncios
const IMG_VALORANT = '/images/ultra hd/jinx-vi-arcane-5k-5120x2880-19980.jpg'
const IMG_LOL = '/images/ultra hd/dark-star-league-of-5120x2880-20209.jpg'
const IMG_CS2 = '/images/ultra hd/csgowallpaper_373514964365_1696530009_248077988619.jpg'
const BANNER_4K = '/images/ultra hd/baner4k.png'
const BANNER_ZN_4K = '/images/ultra hd/banerzn4k.png'

export const demoAnnouncements: AnnouncementItem[] = [
  { id: '1', image: IMG_VALORANT, title: 'VALORANT' },
  { id: '2', image: IMG_LOL, title: 'League of Legends' },
  { id: '3', image: IMG_CS2, title: 'Counter-Strike 2' },
  { id: '4', image: BANNER_4K, title: 'Banner' },
  { id: '5', image: BANNER_ZN_4K, title: 'Banner' },
]

