'use client'

import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'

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
  
  const [games, setGames] = useState<GameMenu[]>([
    {
      id: 'valorant',
      name: 'VALORANT',
      icon: '🎯',
      image: '/images/valorant/thumbbig-1370812.webp',
      isExpanded: true,
      isConnected: true,
    },
    {
      id: 'lol',
      name: 'League of Legends',
      icon: '⚔️',
      image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
      isExpanded: false,
      isConnected: true,
    },
    {
      id: 'cs2',
      name: 'Counter-Strike 2',
      icon: '🔫',
      image: '/images/cs2/thumbbig-1183755.webp',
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

  return (
    <>
      {/* Fixed sidebar (remains visible while the main content scrolls) */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 h-screen bg-slate-900/95 border-r border-slate-800 flex flex-col z-40">
        {/* Logo */}
        <div className="p-4 border-b border-slate-800">
          <Link href={basePath} className="flex items-center space-x-3 group">
            <div className="w-10 h-10 bg-gradient-to-br from-sky-500 via-cyan-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-sky-500/25">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
              ForFeit
            </span>
          </Link>
        </div>

        {/* User Profile Mini */}
        <div className="p-4 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="w-10 h-10 bg-gradient-to-br from-sky-500 to-blue-600 rounded-full flex items-center justify-center text-white font-bold">
                U
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-slate-900"></div>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white font-medium text-sm truncate">Player123</p>
              <p className="text-gray-500 text-xs">Nível 15</p>
            </div>
            <Link href="/messages" className="relative">
              <svg className="w-5 h-5 text-gray-400 hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </Link>
          </div>
        </div>

        {/* Games Menu */}
        <nav className="flex-1 overflow-y-auto py-4">
          {games.map((game) => (
            <div key={game.id} className="mb-1">
              {/* Game Header */}
              <button
                onClick={() => toggleGame(game.id)}
                className={`w-full flex items-center justify-between px-4 py-3 hover:bg-slate-800/50 transition-colors ${
                  game.isExpanded ? 'bg-slate-800/30' : ''
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded overflow-hidden flex-shrink-0">
                    <Image
                      src={game.image}
                      alt={game.name}
                      width={24}
                      height={24}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className={`text-sm font-medium ${game.isConnected ? 'text-white' : 'text-gray-500'}`}>
                    {game.name}
                  </span>
                  {!game.isConnected && (
                    <span className="text-xs text-gray-600">(não conectado)</span>
                  )}
                </div>
                <svg 
                  className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${game.isExpanded ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Sub Menu */}
              {game.isExpanded && (
                <div className="bg-slate-800/20">
                  <Link
                    href={`${basePath}/${game.id}/missions`}
                    className="flex items-center gap-3 px-4 py-2.5 pl-12 hover:bg-slate-800/50 transition-colors group"
                  >
                    <svg className="w-4 h-4 text-gray-500 group-hover:text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                    </svg>
                    <span className="text-sm text-gray-400 group-hover:text-white">Missões</span>
                  </Link>
                  <Link
                    href={`${basePath}/${game.id}/stats`}
                    className="flex items-center gap-3 px-4 py-2.5 pl-12 hover:bg-slate-800/50 transition-colors group"
                  >
                    <svg className="w-4 h-4 text-gray-500 group-hover:text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                    <span className="text-sm text-gray-400 group-hover:text-white">Estatísticas</span>
                  </Link>
                </div>
              )}
            </div>
          ))}

          {/* Add Game */}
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
        </nav>

        {/* Bottom Actions */}
        <div className="p-4 border-t border-slate-800 space-y-2">
          <Link
            href="/shop"
            className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800/50 transition-colors group"
          >
            <svg className="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm text-gray-400 group-hover:text-white">Comprar Tokens</span>
          </Link>
          <Link
            href="/premium"
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 hover:border-amber-500/40 transition-colors group"
          >
            <svg className="w-5 h-5 text-amber-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z" />
            </svg>
            <span className="text-sm text-amber-400 group-hover:text-amber-300 font-medium">Premium</span>
          </Link>
        </div>
      </aside>

      {/* Spacer to preserve layout width for pages that render Sidebar inline */}
      <div className="w-64 flex-shrink-0" aria-hidden="true" />
    </>
  )
}
