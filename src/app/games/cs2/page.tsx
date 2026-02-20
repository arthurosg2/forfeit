'use client'

import { useState } from 'react'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import { useRouter } from 'next/navigation'
import GameAccountConnector from '@/components/GameAccountConnector'
import dynamic from 'next/dynamic'
const BettingInterface = dynamic(() => import('@/components/BettingInterface'), { ssr: false })

export default function CounterStrike2Page() {
  const router = useRouter()
  const [player, setPlayer] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'connect' | 'bet'>('connect')
  const [isConnecting, setIsConnecting] = useState(false)
  const [shareCode1, setShareCode1] = useState('')
  const [shareCode2, setShareCode2] = useState('')

  async function connectSteamAccount() {
    setIsConnecting(true)
    const STEAM_OPENID_URL: string = "https://steamcommunity.com/openid/login"
    const params = {
      'openid.ns': 'http://specs.openid.net/auth/2.0',
      'openid.mode': 'checkid_setup',
      'openid.return_to': origin + '/api/connection/steam',
      'openid.realm': origin,
      'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
      'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select'
    }
    const URL: string = STEAM_OPENID_URL + '?' + new URLSearchParams(params).toString()
    router.push(URL)
  }

  const handleAccountConnected = (connectedPlayer: any) => {
    setPlayer(connectedPlayer)
    setActiveTab('bet')
  }

  const handleBetPlaced = (bet: any) => {
    alert(`Aposta criada com sucesso! ID: ${bet.id}`)
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <Image
          src="/images/cs2/thumbbig-1183755.webp"
          alt="Counter-Strike 2"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          quality={85}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/50 to-slate-950" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-red-400 bg-clip-text text-transparent">
                Counter-Strike 2
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto px-4">
              Suas partidas competitivas com mais emoção! Ganhe por eliminação e domine o mapa
            </p>
          </div>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-1.5 border border-slate-700">
              <button
                onClick={() => setActiveTab('connect')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'connect'
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Conectar Conta
              </button>
              <button
                onClick={() => setActiveTab('bet')}
                disabled={!player}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'bet'
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                Fazer Aposta
              </button>
            </div>
          </div>

          {/* Content */}
          {activeTab === 'connect' && (
            <Card className="p-8">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                  <svg className="w-10 h-10 text-white" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  Conectar conta Steam
                </h2>
                <p className="text-gray-400">
                  Vincule sua conta Steam e informe os share codes para jogar Counter-Strike 2 valendo
                </p>
              </div>

              {/* Share Code 1 */}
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

              {/* Share Code 2 */}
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
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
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
          )}

          {activeTab === 'bet' && player && (
            <BettingInterface
              gameId="counter-strike-2"
              gameName="Counter-Strike 2"
              player={player}
              onBetPlaced={handleBetPlaced}
            />
          )}

          {activeTab === 'bet' && !player && (
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <p className="text-gray-400 mb-4">
                Você precisa conectar sua conta primeiro
              </p>
              <button
                onClick={() => setActiveTab('connect')}
                className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-sky-400 hover:to-blue-500 transition-all"
              >
                Conectar Conta
              </button>
            </Card>
          )}
        </div>

        {/* Game Info */}
        <section className="mt-20">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Como jogar{' '}
            <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
              valendo
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card hover className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-orange-500/20">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Conecte sua conta</h3>
              <p className="text-gray-400">Vincule sua conta Steam de forma segura</p>
            </Card>

            <Card hover className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-sky-500/20">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Escolha seu desafio</h3>
              <p className="text-gray-400">Selecione o valor e o desafio que quer completar</p>
            </Card>

            <Card hover className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Jogue e ganhe</h3>
              <p className="text-gray-400">Complete o desafio e receba seu dinheiro</p>
            </Card>
          </div>
        </section>

        {/* Supported Modes */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Modos suportados
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {['Competitive', 'Wingman', 'Premier', 'Casual'].map((mode) => (
              <Card key={mode} className="p-4 text-center">
                <p className="text-white font-medium">{mode}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* CS2 Specific Info */}
        <section className="mt-20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <Card className="p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">🎯</span>
                Desafios disponíveis
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span>
                  Ganhe partidas competitivas
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span>
                  Faça eliminações específicas
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span>
                  Alcance pontuação mínima
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span>
                  Sobreviva rounds consecutivos
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-sky-400 rounded-full"></span>
                  Suba de patente
                </li>
              </ul>
            </Card>

            <Card className="p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-2xl">🛡️</span>
                Segurança garantida
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  Integração oficial com Steam API
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  Dados públicos apenas
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  Sem acesso a senhas
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  Verificação de identidade
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-green-400 rounded-full"></span>
                  Anti-fraude rigoroso
                </li>
              </ul>
            </Card>
          </div>
        </section>

        {/* Requirements */}
        <section className="mt-20">
          <Card className="p-6 max-w-4xl mx-auto bg-amber-900/10 border-amber-500/20">
            <h3 className="text-xl font-bold text-amber-400 mb-4 flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Requisitos para jogar
            </h3>
            <ul className="text-amber-300/80 space-y-2">
              <li>• CS2 Prime Status ativo</li>
              <li>• Mínimo de 10 partidas competitivas</li>
              <li>• Conta Steam verificada</li>
              <li>• Maior de 18 anos</li>
            </ul>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  )
}
