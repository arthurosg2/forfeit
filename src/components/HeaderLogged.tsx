'use client'

import Link from 'next/link'
import { useState } from 'react'
import Button from './ui/Button'
import Badge from './ui/Badge'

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

export default function HeaderLogged() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false)
  const [isProfileOpen, setIsProfileOpen] = useState(false)
  const [notifications, setNotifications] = useState(mockNotifications)

  const unreadCount = notifications.filter(n => !n.read).length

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

  return (
    <header className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/60">
      <div className="px-6">
        <div className="flex items-center justify-between h-16">
          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            <Link 
              href="/dashboard" 
              className="px-4 py-2 text-white font-medium rounded-lg bg-sky-500/10 border border-sky-500/20"
            >
              Home
            </Link>
            <Link 
              href="/games" 
              className="px-4 py-2 text-gray-400 hover:text-white rounded-lg hover:bg-slate-800/50 transition-colors"
            >
              Jogos
            </Link>
            <Link 
              href="/dashboard/bet" 
              className="px-4 py-2 text-gray-400 hover:text-white rounded-lg hover:bg-slate-800/50 transition-colors"
            >
              Bet
            </Link>
            <Link 
              href="/deposit" 
              className="px-4 py-2 text-gray-400 hover:text-white rounded-lg hover:bg-slate-800/50 transition-colors"
            >
              Depositar
            </Link>
          </nav>

          {/* Right Side - Wallet & User */}
          <div className="flex items-center space-x-3">
            {/* Wallet Info */}
            <div className="hidden md:flex items-center space-x-3">
              {/* Coins */}
              <div className="flex items-center space-x-2 bg-slate-800/50 rounded-lg px-3 py-1.5 border border-slate-700">
                <span className="text-yellow-400 text-lg">💰</span>
                <span className="text-white font-medium">R$ {mockUser.coins.toFixed(2)}</span>
              </div>
              
              {/* Tokens */}
              <div className="flex items-center space-x-2 bg-slate-800/50 rounded-lg px-3 py-1.5 border border-slate-700">
                <span className="text-cyan-400 text-lg">🎫</span>
                <span className="text-white font-medium">{mockUser.tokens}</span>
              </div>
            </div>

            {/* Deposit Button */}
            <Link href="/deposit" className="hidden sm:block">
              <Button size="sm" className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500">
                + Depositar
              </Button>
            </Link>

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
                <div className="absolute right-0 mt-2 w-80 bg-slate-800 rounded-xl shadow-xl border border-slate-700 overflow-hidden z-50">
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
                className="flex items-center space-x-2 p-1.5 rounded-lg hover:bg-slate-800/50 transition-colors"
              >
                <div className="w-9 h-9 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-lg flex items-center justify-center text-white font-bold">
                  {mockUser.name.charAt(0)}
                </div>
                <svg className="w-4 h-4 text-gray-400 hidden sm:block" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {/* Profile Dropdown */}
              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-64 bg-slate-800 rounded-xl shadow-xl border border-slate-700 overflow-hidden z-50">
                  <div className="p-4 border-b border-slate-700">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-xl flex items-center justify-center text-white font-bold text-lg">
                        {mockUser.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-white font-medium">{mockUser.name}</p>
                        <p className="text-gray-400 text-sm">@{mockUser.username}</p>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center gap-2">
                      <Badge variant="info">Nível {mockUser.level}</Badge>
                      <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-sky-500 to-cyan-500 w-3/4"></div>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Wallet */}
                  <div className="p-3 border-b border-slate-700 md:hidden">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Saldo</span>
                      <span className="text-white font-medium">R$ {mockUser.coins.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm mt-1">
                      <span className="text-gray-400">Tokens</span>
                      <span className="text-white font-medium">{mockUser.tokens}</span>
                    </div>
                  </div>

                  <nav className="p-2">
                    <Link href="/dashboard/profile" className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                      </svg>
                      Perfil
                    </Link>
                    <Link href="/dashboard/wallet" className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                      Carteira
                    </Link>
                    <Link href="/dashboard/history" className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      Histórico
                    </Link>
                    <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:text-white hover:bg-slate-700/50 rounded-lg transition-colors">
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
          <div className="lg:hidden py-4 border-t border-slate-800/50">
            <nav className="flex flex-col space-y-2">
              <Link href="/dashboard" className="px-4 py-2 text-white font-medium rounded-lg bg-sky-500/10">
                Home
              </Link>
              <Link href="/games" className="px-4 py-2 text-gray-300 hover:text-white rounded-lg hover:bg-slate-800/50">
                Jogos
              </Link>
              <Link href="/dashboard/bet" className="px-4 py-2 text-gray-300 hover:text-white rounded-lg hover:bg-slate-800/50">
                Bet
              </Link>
              <Link href="/deposit" className="px-4 py-2 text-gray-300 hover:text-white rounded-lg hover:bg-slate-800/50">
                Depositar
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
