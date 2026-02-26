'use client'

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import { SIDEBAR_GAME_SUB_ITEMS } from '@/lib/navigationConfig'

const SIDEBAR_COLLAPSED_KEY = 'forfeit-sidebar-collapsed'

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
  const basePath = '/dashboard'

  const [isCollapsed, setIsCollapsed] = useState(false)
  const [mounted, setMounted] = useState(false)
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SIDEBAR_COLLAPSED_KEY)
      if (stored !== null) setIsCollapsed(stored === 'true')
    } catch (_) {}
    setMounted(true)
  }, [])
  const toggleCollapsed = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setIsCollapsed(prev => {
      const next = !prev
      try { localStorage.setItem(SIDEBAR_COLLAPSED_KEY, String(next)) } catch (_) {}
      return next
    })
  }
  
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

  const sidebarWidth = isCollapsed ? 'w-16' : 'w-72'
  const sidebarTransition = mounted ? 'transition-[width] duration-200 ease-in-out' : ''

  return (
    <>
      {/* Sidebar: oculto em mobile; retrátil em md+ */}
      <aside
        className={`fixed left-0 top-0 bottom-0 h-screen bg-slate-900/95 border-r border-slate-800 flex flex-col z-40 hidden md:flex overflow-hidden min-w-0 ${sidebarWidth} ${sidebarTransition}`}
        aria-label="Menu lateral"
      >
        {/* Logo + toggle */}
        <div className={`flex-shrink-0 p-4 border-b border-slate-800 flex items-center gap-2 ${isCollapsed ? 'justify-center px-0' : 'justify-between'}`}>
          <Link href={basePath} className={`flex items-center min-w-0 ${isCollapsed ? 'justify-center w-full' : 'space-x-3'} group`}>
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-sky-500/25 flex-shrink-0">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            {!isCollapsed && (
              <span className="text-xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent whitespace-nowrap truncate">
                ForFeit
              </span>
            )}
          </Link>
          {!isCollapsed && (
            <button
              type="button"
              onClick={toggleCollapsed}
              className="flex-shrink-0 p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800/50 transition-colors"
              title="Recolher menu"
              aria-label="Recolher menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 7l-7-7 7-7" />
              </svg>
            </button>
          )}
        </div>

        {/* Clan - Em breve (oculto quando recolhido) */}
        {!isCollapsed && (
          <div className="p-4 border-b border-slate-800 group/clan cursor-default">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center text-white flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium text-sm truncate">Clan</p>
                <p className="text-gray-500 text-xs truncate group-hover/clan:text-sky-400 transition-colors">
                  Em breve…
                </p>
              </div>
              <span className="text-gray-500 group-hover/clan:text-sky-400 transition-colors" title="Em breve">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </span>
            </div>
          </div>
        )}

        {/* Games Menu */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden py-4">
          {games.map((game) => (
            <div key={game.id} className="mb-1">
              {isCollapsed ? (
                /* Modo recolhido: só ícone, link para primeira sub-rota */
                <div className="px-2 flex justify-center">
                  <Link
                    href={`${basePath}/${game.id}/${SIDEBAR_GAME_SUB_ITEMS[0].pathSegment}`}
                    className={`flex items-center justify-center w-10 h-10 rounded-lg transition-colors ${
                      isGameActive(game.id) ? 'bg-sky-500/10 border border-sky-500/20' : 'hover:bg-slate-800/50'
                    }`}
                    title={game.name}
                  >
                    <div className="w-6 h-6 rounded overflow-hidden">
                      <Image src={game.image} alt={game.name} width={24} height={24} className="w-full h-full object-cover" />
                    </div>
                  </Link>
                </div>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => toggleGame(game.id)}
                    className={gameHeaderClass(game)}
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-6 h-6 rounded overflow-hidden flex-shrink-0">
                        <Image src={game.image} alt={game.name} width={24} height={24} className="w-full h-full object-cover" />
                      </div>
                      <span className={`text-sm font-medium truncate ${isGameActive(game.id) ? 'text-white' : game.isConnected ? 'text-white' : 'text-gray-500'}`}>
                        {game.name}
                      </span>
                      {!game.isConnected && (
                        <span className="text-xs text-gray-600 flex-shrink-0">(não conectado)</span>
                      )}
                    </div>
                    <svg className={`w-4 h-4 text-gray-400 transition-transform duration-200 flex-shrink-0 ${game.isExpanded ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>
                  {(game.isExpanded || isGameActive(game.id)) && (
                    <div className="bg-slate-800/20">
                      {SIDEBAR_GAME_SUB_ITEMS.map((sub) => {
                        const active = isSubItemActive(game.id, sub.pathSegment)
                        const iconPath =
                          sub.pathSegment === 'missions'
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
                            <span className={subTextClass(active)}>{sub.label}</span>
                          </Link>
                        )
                      })}
                    </div>
                  )}
                </>
              )}
            </div>
          ))}

          {/* Adicionar Jogo (oculto quando recolhido) */}
          {!isCollapsed && (
            <div className="px-4 mt-4">
              <Link
                href="/games"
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

        {/* Bottom: Premium + botão expandir quando recolhido */}
        <div className={`flex-shrink-0 p-4 border-t border-slate-800 space-y-2 ${isCollapsed ? 'flex flex-col items-center gap-2' : ''}`}>
          {isCollapsed ? (
            <>
              <Link
                href="/premium"
                className="p-2 rounded-lg text-amber-400 hover:text-amber-300 hover:bg-slate-800/50 transition-colors"
                title="Premium"
                aria-label="Premium"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
                </svg>
              </Link>
              <button
                type="button"
                onClick={toggleCollapsed}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800/50 transition-colors"
                title="Expandir menu"
                aria-label="Expandir menu"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
                </svg>
              </button>
            </>
          ) : (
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
        </div>
      </aside>

      {/* Spacer: mesma largura da sidebar (retrátil) */}
      <div className={`hidden md:block flex-shrink-0 min-w-0 ${sidebarWidth} ${sidebarTransition}`} aria-hidden="true" />
    </>
  )
}
