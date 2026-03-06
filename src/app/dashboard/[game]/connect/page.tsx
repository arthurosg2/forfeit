'use client'

import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import GameAccountConnector from '@/components/GameAccountConnector'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import Footer from '@/components/Footer'
import Image from 'next/image'
import { useParams, useRouter } from 'next/navigation'
import { useState } from 'react'
import { useSession } from '../../SessionProvider'

const gameData: Record<string, { name: string; image: string }> = {
  valorant: {
    name: 'VALORANT',
    image: '/images/valorant/thumbbig-1370812.webp',
  },
  lol: {
    name: 'League of Legends',
    image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
  },
  cs2: {
    name: 'Counter-Strike 2',
    image: '/images/cs2/thumbbig-1183755.webp',
  },
}

const VALID_GAMES = ['valorant', 'lol', 'cs2'] as const

export default function GameConnectPage() {
  const session = useSession()
  const params = useParams()
  const router = useRouter()
  const gameId = (params.game as string) || 'valorant'
  const normalizedGameId = VALID_GAMES.includes(gameId as (typeof VALID_GAMES)[number]) ? gameId : 'valorant'
  const game = gameData[normalizedGameId] || gameData.valorant

  const [isConnecting, setIsConnecting] = useState(false)
  const [shareCode1, setShareCode1] = useState('')
  const [shareCode2, setShareCode2] = useState('')

  async function connectSteamAccount() {
    setIsConnecting(true)
    const STEAM_OPENID_URL = 'https://steamcommunity.com/openid/login'
    const params = {
      'openid.ns': 'http://specs.openid.net/auth/2.0',
      'openid.mode': 'checkid_setup',
      'openid.return_to': (typeof window !== 'undefined' ? window.location.origin : '') + '/api/connection/steam',
      'openid.realm': typeof window !== 'undefined' ? window.location.origin : '',
      'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
      'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select',
    }
    const url = STEAM_OPENID_URL + '?' + new URLSearchParams(params).toString()
    router.push(url)
  }

  return (
    <div className="flex-1 min-h-0 min-w-0 flex bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-0 min-w-0">
        <HeaderLogged
          userName={session.user_name}
          discriminator={session.discriminator}
          nextLevelXp={session.nextLevelXp}
          xp={session.nivelData.current_xp}
          level={session.nivelData.current_level}
        />
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
          <main className="flex-1 px-6 py-6 min-w-0">
            <div className="container-responsive">
              <div className="mb-6">
                <EmailVerificationBanner
                  email={session.email}
                  isVerified={session.isVerified}
                  onResendEmail={() => alert('Email de verificação reenviado!')}
                />
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <Image
                    src={game.image}
                    alt={game.name}
                    fill
                    className="object-cover"
                    sizes="64px"
                    quality={80}
                  />
                </div>
                <div>
                  <h1 className="text-4xl font-bold text-white mb-1">Conectar — {game.name}</h1>
                  <p className="text-gray-400">
                    Vincule sua conta para apostar e acompanhar suas partidas.
                  </p>
                </div>
              </div>

              <div>
                {normalizedGameId === 'cs2' ? (
                  <Card className="p-8">
                    <div className="text-center mb-8">
                      <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                        <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                          <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
                        </svg>
                      </div>
                      <h2 className="text-2xl font-bold text-white mb-2">Conectar conta Steam</h2>
                      <p className="text-gray-400">
                        Vincule sua conta Steam e informe os share codes para jogar Counter-Strike 2 valendo
                      </p>
                    </div>
                    <div className="mb-6">
                      <label htmlFor="share-code-1" className="block text-sm font-medium text-gray-300 mb-2">
                        Share Code da partida
                      </label>
                      <input
                        id="share-code-1"
                        type="text"
                        value={shareCode1}
                        onChange={(e) => setShareCode1(e.target.value)}
                        placeholder="Ex: CSGO-xxxxx-xxxxx-xxxxx-xxxxx-xxxxx"
                        className="w-full px-4 py-3 bg-slate-800/80 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                      />
                      <p className="text-xs text-gray-500 mt-1.5">
                        Código que você copia após a partida no CS2 (Copiar link da partida / Share code)
                      </p>
                    </div>
                    <div className="mb-8">
                      <label htmlFor="share-code-2" className="block text-sm font-medium text-gray-300 mb-2">
                        Share Code (segundo)
                      </label>
                      <input
                        id="share-code-2"
                        type="text"
                        value={shareCode2}
                        onChange={(e) => setShareCode2(e.target.value)}
                        placeholder="Ex: CSGO-xxxxx-xxxxx-xxxxx-xxxxx-xxxxx"
                        className="w-full px-4 py-3 bg-slate-800/80 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                      />
                      <p className="text-xs text-gray-500 mt-1.5">
                        Segundo share code quando necessário para verificação
                      </p>
                    </div>
                    <Button
                      onClick={connectSteamAccount}
                      disabled={isConnecting}
                      className="w-full bg-gradient-to-r from-slate-700 to-slate-800 hover:from-slate-600 hover:to-slate-700"
                      size="lg"
                    >
                      {isConnecting ? (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Conectando...
                        </span>
                      ) : (
                        <span className="flex items-center justify-center gap-2">
                          <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
                          </svg>
                          Conectar com Steam
                        </span>
                      )}
                    </Button>
                    <div className="mt-8 pt-6 border-t border-slate-700">
                      <div className="flex items-start gap-3">
                        <div className="w-10 h-10 bg-green-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        </div>
                        <div>
                          <h4 className="text-white font-medium mb-1">Conexão segura</h4>
                          <p className="text-gray-400 text-sm">
                            Utilizamos a API oficial da Steam. Nunca pedimos sua senha.
                          </p>
                        </div>
                      </div>
                    </div>
                  </Card>
                ) : (
                  <GameAccountConnector
                    gameId={normalizedGameId === 'lol' ? 'league-of-legends' : 'valorant'}
                    gameName={game.name}
                    onAccountConnected={() => router.refresh()}
                  />
                )}
              </div>
            </div>
          </main>
          <div className="flex-shrink-0">
            <Footer />
          </div>
        </div>
      </div>
    </div>
  )
}
