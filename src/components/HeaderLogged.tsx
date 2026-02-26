'use client'

import Link from 'next/link'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import Button from './ui/Button'
import Badge from './ui/Badge'
import { HEADER_NAV_ITEMS, getNavHref, SIDEBAR_GAME_SUB_ITEMS, type HeaderNavItem } from '@/lib/navigationConfig'
import OverlayButton from './OverlayButton'

interface UserData {
  name: string
  username: string
  avatar?: string
  coins: number
  tokens: number
  level: number
}

interface Notification {
  id: string
  type: 'bet' | 'reward' | 'system'
  title: string
  message: string
  time: string
  read: boolean
}

const mockUser: UserData = {
  name: 'Jogador',
  username: 'player123',
  coins: 1250,
  tokens: 45,
  level: 12,
}

const mockNotifications: Notification[] = [
  { id: '1', type: 'reward', title: 'Você ganhou!', message: 'Sua aposta em VALORANT foi um sucesso! +R$ 18,00', time: '2 min', read: false },
  { id: '2', type: 'bet', title: 'Aposta ativa', message: 'Sua partida de LoL começou. Boa sorte!', time: '15 min', read: false },
  { id: '3', type: 'system', title: 'Novo torneio', message: 'Liga Premier Valorant está com inscrições abertas!', time: '1h', read: true },
  { id: '4', type: 'reward', title: 'Missão completa', message: 'Você completou 5 vitórias semanais! +50 tokens', time: '2h', read: true },
]

export default function HeaderLogged({ userName, discriminator, nextLevelXp, xp, level }: { userName?: string; discriminator?: string; nextLevelXp?: number; xp?: number; level?: number }) {
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)

  const unreadCount = notifications.filter(n => !n.read).length

  const isActive = (item: HeaderNavItem) => {
    if (item.href === '/dashboard') {
      const isGameSubPage = pathname && pathname.split('/').length >= 4 && ['missions', 'stats', 'bet'].includes(pathname.split('/')[3])
      const isShop = pathname === '/dashboard/shop' || pathname === '/demo/shop'
      return (pathname === '/dashboard' || pathname === '/demo' || (pathname?.startsWith('/dashboard/') || pathname?.startsWith('/demo/'))) && !isGameSubPage && !isShop
    }
    if (item.href === '/dashboard/shop') {
      return pathname === '/dashboard/shop' || pathname === '/demo/shop'
    }
    return false
  }
  const navLinkClass = (item: HeaderNavItem) =>
    isActive(item)
      ? 'px-4 py-2 text-white font-medium rounded-lg bg-sky-500/10 border border-sky-500/20'
      : 'px-4 py-2 text-gray-400 hover:text-white rounded-lg hover:bg-slate-800/50 transition-colors'

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'reward':
        return '🎉'
      case 'bet':
        return '🎮'
      case 'system':
        return '📢'
      default:
        return '📌'
    }
  }

  const basePath = pathname?.startsWith('/demo') ? '/demo' : '/dashboard'
  const mobileGames = [
    { id: 'valorant', name: 'VALORANT' },
    { id: 'lol', name: 'League of Legends' },
    { id: 'cs2', name: 'Counter-Strike 2' },
  ]

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/60">
      <div className="px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 sm:h-16">
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {HEADER_NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={getNavHref(item, pathname)}
                className={navLinkClass(item)}
              >
                {item.label}
              </Link>
            ))}
            {/* Tracker - em destaque */}
            <Link
              href="/download"
              className="px-4 py-2 text-cyan-400 font-semibold rounded-lg bg-cyan-500/15 border border-cyan-400/40 hover:bg-cyan-500/25 hover:text-cyan-300 hover:border-cyan-400/60 transition-colors duration-200"
            >
              Tracker
            </Link>
          </nav>

          {/* Right Side - Wallet & User */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            {/* Carteira + Saldo (coins = dinheiro total) */}
            <Link
              href={pathname?.startsWith('/demo') ? '/demo/wallet' : '/dashboard/wallet'}
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700/50 hover:border-sky-500/30 hover:bg-slate-800/70 transition-colors"
            >
              {/* Ícone carteira estilo G-Loot - bifold minimal */}
              <span className="flex-shrink-0 text-slate-400" aria-hidden>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-6 h-6">
                  <path d="M19 7V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M19 7h2a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 9h18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center flex-shrink-0 shadow-sm ring-1 ring-amber-600/20">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="none" className="text-amber-900/80">
                    <circle cx="12" cy="12" r="8" fill="currentColor" />
                    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="1.5" opacity="0.6" />
                  </svg>
                </span>
                <span className="text-sm font-semibold text-white tabular-nums">R$ {mockUser.coins.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}</span>
              </span>
            </Link>

            {/* Depositar e Sacar */}
            <div className="hidden sm:flex items-center gap-2">
              <Link href={pathname?.startsWith('/demo') ? '/demo/deposit' : '/dashboard/deposit'}>
                <Button size="sm" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500">
                  + Depositar
                </Button>
              </Link>
              <Link href={pathname?.startsWith('/demo') ? '/demo/withdraw' : '/dashboard/withdraw'}>
                <Button size="sm" variant="outline" className="border-amber-500/50 text-amber-400 hover:bg-amber-500/10 hover:border-amber-400/70">
                  Sacar
                </Button>
              </Link>
            </div>

            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsNotificationsOpen(!isNotificationsOpen)
                  setIsProfileOpen(false)
                }}
                className="relative p-2 text-gray-400 hover:text-white rounded-lg hover:bg-slate-800/50 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-medium">
                    {unreadCount}
                  </span>
                )}
              </button>

              {/* Notifications Dropdown */}
              {isNotificationsOpen && (
                <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] bg-slate-800 rounded-xl shadow-xl border border-slate-700 overflow-hidden z-50">
                  <div className="p-4 border-b border-slate-700 flex items-center justify-between">
                    <h3 className="text-white font-semibold">Notificações</h3>
                    {unreadCount > 0 && (
                      <button 
                        onClick={markAllAsRead}
                        className="text-sky-400 text-sm hover:text-sky-300"
                      >
                        Marcar como lidas
                      </button>
                    )}
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notification) => (
                      <div 
                        key={notification.id}
                        className={`p-4 border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors ${!notification.read ? 'bg-sky-500/5' : ''}`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="text-xl">{getNotificationIcon(notification.type)}</span>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <p className="text-white font-medium text-sm">{notification.title}</p>
                              {!notification.read && (
                                <span className="w-2 h-2 bg-sky-400 rounded-full"></span>
                              )}
                            </div>
                            <p className="text-gray-400 text-sm truncate">{notification.message}</p>
                            <p className="text-gray-500 text-xs mt-1">{notification.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Link 
                    href="/notifications"
                    className="block p-3 text-center text-sky-400 hover:text-sky-300 text-sm border-t border-slate-700"
                  >
                    Ver todas
                  </Link>
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="relative">
              <button
                onClick={() => {
                  setIsProfileOpen(!isProfileOpen)
                  setIsNotificationsOpen(false)
                }}
                className="flex items-center space-x-2 p-1.5 rounded-lg hover:bg-slate-800/50 transition-colors active:scale-[0.97] transition-transform duration-150"
              >
                <div className="w-9 h-9 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold">
                  {String(userName ?? 'J').charAt(0)}
                </div>
                <svg
                  className={`w-4 h-4 text-gray-400 hidden sm:block transition-transform duration-200 ease-out ${isProfileOpen ? 'rotate-180' : 'rotate-0'}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Profile Dropdown */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] bg-slate-800 rounded-xl shadow-xl border border-slate-700 overflow-hidden z-50">
                  <div className="p-4 border-b border-slate-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                        {String(userName ?? 'J').charAt(0).toUpperCase()}
                      </div>
                      <div>
                        <p className="text-white font-medium">{userName ?? 'Jogador'}</p>
                        <p className="text-gray-400 text-sm">@{userName ?? 'Jogador'}{discriminator ?? '#0001'}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Badge variant="info">Nível {level}</Badge>
                      <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-sky-500 to-cyan-500"
                          style={{ width: `${Math.min(((xp ?? 0) / (nextLevelXp ?? 1)) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>

                  <nav className="p-2">
                    <Link href={pathname?.startsWith('/demo') ? '/demo/profile' : '/dashboard/profile'} className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      Perfil
                    </Link>
                    <Link href={pathname?.startsWith('/demo') ? '/demo/wallet' : '/dashboard/wallet'} className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      Carteira
                    </Link>
                    <Link href={pathname?.startsWith('/demo') ? '/demo/deposit' : '/dashboard/deposit'} className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                      Depositar
                    </Link>
                    <Link href={pathname?.startsWith('/demo') ? '/demo/withdraw' : '/dashboard/withdraw'} className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v2M7 15h10M7 15l4 4m0 0l4-4m-4 4V9" />
                      </svg>
                      Sacar
                    </Link>
                    <Link href={pathname?.startsWith('/demo') ? '/demo/history' : '/dashboard/history'} className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Histórico
                    </Link>
                    <Link href={pathname?.startsWith('/demo') ? '/demo/settings' : '/dashboard/settings'} className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      Configurações
                    </Link>
                    <Link href="/how-it-works" className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Como funciona
                    </Link>
                    <Link href="/download" className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                      Tracker
                    </Link>
                  </nav>

                  <div className="p-2 border-t border-slate-700">
                    <button className="flex items-center gap-3 px-3 py-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors w-full">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                      </svg>
                      Sair
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden text-gray-300 hover:text-white transition-colors p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {isMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden py-4 border-t border-slate-800/50 max-h-[70vh] overflow-y-auto">
            <nav className="flex flex-col space-y-2">
              {HEADER_NAV_ITEMS.map((item) => (
                  <Link
                    key={item.href}
                    href={getNavHref(item, pathname)}
                  className={isActive(item) ? 'px-4 py-2 text-white font-medium rounded-lg bg-sky-500/10 border border-sky-500/20' : 'px-4 py-2 text-gray-300 hover:text-white rounded-lg hover:bg-slate-800/50'}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/download"
                className="px-4 py-2 text-cyan-400 font-semibold rounded-lg bg-cyan-500/15 border border-cyan-400/40 hover:bg-cyan-500/25 hover:text-cyan-300"
                onClick={() => setIsMenuOpen(false)}
              >
                Tracker
              </Link>
              {/* Jogos (mobile) */}
              <div className="pt-2 mt-2 border-t border-slate-700/50">
                <p className="px-4 py-1 text-xs font-semibold text-slate-500 uppercase tracking-wider">Jogos</p>
                {mobileGames.map((game) => (
                  <div key={game.id} className="pl-4 py-1 space-y-1">
                    <p className="text-slate-400 text-sm font-medium">{game.name}</p>
                    <div className="flex flex-wrap gap-2">
                      {SIDEBAR_GAME_SUB_ITEMS.map((sub) => (
                        <Link
                          key={sub.pathSegment}
                          href={`${basePath}/${game.id}/${sub.pathSegment}`}
                          className="px-3 py-1.5 text-xs rounded-lg bg-slate-800/80 text-slate-300 hover:text-white hover:bg-slate-700"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
