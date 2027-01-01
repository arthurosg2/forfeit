'use client'

import { SIDEBAR_GAME_SUB_ITEMS } from '@/lib/navigationConfig'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import OverlayButton from './OverlayButton'

const SIDEBAR_WIDTH_COLLAPSED = '4rem'   // w-16
const SIDEBAR_WIDTH_EXPANDED = '18rem'   // w-72

interface GameMenu {
  id: string
  name: string
  icon: string
  image: string
  isExpanded: boolean
  isConnected: boolean
}

export default function Sidebar() {
  const pathname = usePathname()
  const isDemo = pathname?.startsWith('/demo')
  const basePath = isDemo ? '/demo' : '/dashboard'

  const [isPinned, setIsPinned] = useState(true)
  const [isHovered, setIsHovered] = useState(false)
  const isExpanded = isPinned || isHovered
  
  const [games, setGames] = useState<GameMenu[]>([
    {
      id: 'valorant',
      name: 'VALORANT',
      icon: '🎯',
      image: '/images/ultra hd/jinx-vi-arcane-5k-5120x2880-19980.jpg',
      isExpanded: true,
      isConnected: true,
    },
    {
      id: 'lol',
      name: 'League of Legends',
      icon: '⚔️',
      image: '/images/ultra hd/dark-star-league-of-5120x2880-20209.jpg',
      isExpanded: false,
      isConnected: true,
    },
    {
      id: 'cs2',
      name: 'Counter-Strike 2',
      icon: '🔫',
      image: '/images/ultra hd/csgowallpaper_373514964365_1696530009_248077988619.jpg',
      isExpanded: false,
      isConnected: false,
    },
  ])

  const toggleGame = (gameId: string) => {
    setGames(games.map(game => 
      game.id === gameId 
        ? { ...game, isExpanded: !game.isExpanded }
        : game
    ))
  }

  const isGameActive = (gameId: string) =>
    SIDEBAR_GAME_SUB_ITEMS.some(
      (sub) => pathname === `${basePath}/${gameId}/${sub.pathSegment}` || pathname?.startsWith(`${basePath}/${gameId}/${sub.pathSegment}/`)
    )
  const isSubItemActive = (gameId: string, pathSegment: string) =>
    pathname === `${basePath}/${gameId}/${pathSegment}` || pathname?.startsWith(`${basePath}/${gameId}/${pathSegment}/`)

  const gameHeaderClass = (game: GameMenu) => {
    const active = isGameActive(game.id)
    return `w-full flex items-center justify-between px-4 py-3 transition-colors rounded-lg ${
      active ? 'bg-sky-500/10 border border-sky-500/20 text-white' : `hover:bg-slate-800/50 ${game.isExpanded ? 'bg-slate-800/30' : ''}`
    }`
  }
  const subLinkClass = (active: boolean) =>
    active
      ? 'flex items-center gap-3 px-4 py-2.5 pl-12 bg-sky-500/10 border-l-2 border-sky-500 text-white'
      : 'flex items-center gap-3 px-4 py-2.5 pl-12 hover:bg-slate-800/50 transition-colors group'
  const subIconClass = (active: boolean) =>
    active ? 'w-4 h-4 text-sky-400' : 'w-4 h-4 text-gray-500 group-hover:text-sky-400'
  const subTextClass = (active: boolean) =>
    active ? 'text-sm text-white font-medium' : 'text-sm text-gray-400 group-hover:text-white'

  const sidebarWidth = isExpanded ? SIDEBAR_WIDTH_EXPANDED : SIDEBAR_WIDTH_COLLAPSED

  return (
    <div
      className="hidden md:block flex-shrink-0 transition-[width] duration-200 ease-out relative"
      style={{ width: sidebarWidth, minWidth: SIDEBAR_WIDTH_COLLAPSED }}
    >
      {/* Sidebar fixa: fica dentro do wrapper que reserva espaço no fluxo */}
      <aside
        className="fixed left-0 top-0 bottom-0 h-screen bg-slate-900/95 border-r border-slate-800 flex flex-col z-40 transition-[width] duration-200 ease-out overflow-hidden"
        style={{ width: sidebarWidth }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Logo */}
        <div className="p-4 border-b border-slate-800 flex-shrink-0">
          <Link href={basePath} className="flex items-center space-x-3 group min-w-0">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-sky-500/25 flex-shrink-0">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            {isExpanded && (
              <span className="text-xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent whitespace-nowrap">
                ForFeit
              </span>
            )}
          </Link>
        </div>

        {/* Clan - Em breve (hover) */}
        <div className="p-4 border-b border-slate-800 group/clan cursor-default relative overflow-hidden flex-shrink-0">
          <OverlayButton />
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            </div>
            {isExpanded && (
              <>
                <div className="flex-1 min-w-0">
                  <p className="text-white font-medium text-sm truncate">Clan</p>
                </div>
                <span className="text-gray-500 group-hover/clan:text-sky-400 transition-colors flex-shrink-0" title="Em breve">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </span>
              </>
            )}
          </div>
        </div>

        {/* Games Menu */}
        <nav className="flex-1 overflow-y-auto py-4">
          {games.map((game) => (
            <div key={game.id} className="mb-1">
              {/* Game Header */}
              <button
                onClick={() => toggleGame(game.id)}
                className={gameHeaderClass(game)}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-6 h-6 rounded overflow-hidden flex-shrink-0">
                    <Image
                      src={game.image}
                      alt={game.name}
                      width={24}
                      height={24}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  {isExpanded && (
                    <>
                      <span className={`text-sm font-medium truncate ${isGameActive(game.id) ? 'text-white' : game.isConnected ? 'text-white' : 'text-gray-500'}`}>
                        {game.name}
                      </span>
                      {!game.isConnected && (
                        <span className="text-xs text-gray-600 flex-shrink-0">(não conectado)</span>
                      )}
                    </>
                  )}
                </div>
                {isExpanded && (
                  <svg 
                    className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${game.isExpanded ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
              </button>

              {/* Sub Menu */}
              {isExpanded && (game.isExpanded || isGameActive(game.id)) && (
                <div className="bg-slate-800/20">
                  {SIDEBAR_GAME_SUB_ITEMS.map((sub) => {
                    const active = isSubItemActive(game.id, sub.pathSegment)
                    const iconPath =
                      sub.pathSegment === 'connect'
                        ? 'M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1'
                        : sub.pathSegment === 'missions'
                        ? 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4'
                        : sub.pathSegment === 'stats'
                        ? 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z'
                        : 'M13 10V3L4 14h7v7l9-11h-7z'
                    return (
                      <Link
                        key={sub.pathSegment}
                        href={`${basePath}/${game.id}/${sub.pathSegment}`}
                        className={subLinkClass(active)}
                      >
                        <svg className={subIconClass(active)} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconPath} />
                        </svg>
                        {isExpanded && <span className={subTextClass(active)}>{sub.label}</span>}
                      </Link>
                    )
                  })}
                </div>
              )}
            </div>
          ))}

          {/* Add Game */}
          {isExpanded && (
            <div className="px-4 mt-4">
              <Link
                href="/dashboard/games"
                className="flex items-center gap-3 px-3 py-2.5 rounded-lg border border-dashed border-slate-700 hover:border-sky-500/50 hover:bg-slate-800/30 transition-all group"
              >
                <div className="w-6 h-6 rounded bg-slate-800 flex items-center justify-center group-hover:bg-sky-500/20">
                  <svg className="w-4 h-4 text-gray-500 group-hover:text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                </div>
                <span className="text-sm text-gray-500 group-hover:text-gray-300">Adicionar Jogo</span>
              </Link>
            </div>
          )}
        </nav>

        {/* Bottom: Premium + Alfinete fixar/desfixar */}
        <div className="p-4 border-t border-slate-800 space-y-2 flex-shrink-0">
          {isExpanded && (
            <Link
              href="/premium"
              className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 hover:border-amber-500/40 transition-colors group"
            >
              <svg className="w-5 h-5 text-amber-400 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
              </svg>
              <span className="text-sm text-amber-400 group-hover:text-amber-300 font-medium">Premium</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() => setIsPinned(!isPinned)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg font-medium text-sm bg-sky-400/25 border border-sky-400 text-sky-200 hover:bg-sky-400/35 hover:border-sky-300 hover:text-white transition-all shadow-sm shadow-sky-500/20"
            title={isPinned ? 'Desfixar (sidebar recolhe ao sair com o mouse)' : 'Fixar (sidebar sempre aberta)'}
          >
            {isPinned ? (
              <>
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                </svg>
                {isExpanded && <span>Desfixar</span>}
              </>
            ) : (
              <>
                <svg className="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4l16 16" />
                </svg>
                {isExpanded && <span>Fixar</span>}
              </>
            )}
          </button>
        </div>
      </aside>
    </div>
  )
}
