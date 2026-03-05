import type { AnnouncementItem } from '@/components/AnnouncementBanner'

const IMG_VALORANT = '/images/ultra hd/jinx-vi-arcane-5k-5120x2880-19980.jpg'
const IMG_LOL = '/images/ultra hd/dark-star-league-of-5120x2880-20209.jpg'
const IMG_CS2 = '/images/ultra hd/csgowallpaper_373514964365_1696530009_248077988619.jpg'
const BANNER_4K = '/images/ultra hd/baner4k.png'
const BANNER_ZN_4K = '/images/ultra hd/banerzn4k.png'

export const demoAnnouncements: AnnouncementItem[] = [
  {
    id: '1',
    sidebarLabel: 'Free entry',
    title: 'Compete for free!',
    message:
      "Brawl is our G-Loot Special! You compete against other G-Loot players to climb the leaderboard, get on top and win crazy rewards! Interested? Entry Brawl is on us!",
    image: IMG_VALORANT,
    imageAnchor: 'top',
    cta: { label: 'Compete now', href: '/dashboard/valorant/bet' },
  },
  {
    id: '2',
    sidebarLabel: 'G-Loot',
    title: "Who's your top VALORANT pick?",
    message: 'Check the leaderboard and see who dominates. Place your bets and climb the ranks.',
    image: IMG_VALORANT,
    imageAnchor: 'center',
    cta: { label: 'See leaderboard', href: '/dashboard/board' },
  },
  {
    id: '3',
    sidebarLabel: 'Shop',
    title: 'Apex Legends: Fade, the new legend',
    message: 'Unlock exclusive skins and rewards in the shop. Limited time offers.',
    image: IMG_LOL,
    imageAnchor: 'center',
    cta: { label: 'Go to shop', href: '/dashboard/shop' },
  },
  {
    id: '4',
    sidebarLabel: 'Rewards',
    title: "Earn more this week",
    message: 'Complete missions and daily streaks to earn bonus rewards. Double XP weekend active!',
    image: BANNER_4K,
    imageAnchor: 'top',
    cta: { label: 'View rewards', href: '/dashboard' },
  },
  {
    id: '5',
    sidebarLabel: 'CS2',
    title: 'Counter-Strike 2 challenges',
    message: 'New challenges available. Compete and win real prizes.',
    image: IMG_CS2,
    imageAnchor: 'center',
    cta: { label: 'Play now', href: '/dashboard/cs2/bet' },
  },
]
