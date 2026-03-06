'use client'

import AnnouncementBanner from '@/components/AnnouncementBanner'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { demoAnnouncements } from '@/lib/demoAnnouncements'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { useSession } from '../../SessionProvider'
import placeDeduce from './action/deduce'

const Footer = dynamic(() => import('@/components/Footer'), { ssr: true })


const betAmounts = [
  { value: 5, label: 'R$ 5,00', multiplier: 1.8 },
  { value: 10, label: 'R$ 10,00', multiplier: 1.9 },
  { value: 25, label: 'R$ 25,00', multiplier: 2.0 },
  { value: 50, label: 'R$ 50,00', multiplier: 2.1 },
  { value: 100, label: 'R$ 100,00', multiplier: 2.2 },
  { value: 200, label: 'R$ 200,00', multiplier: 2.5 },
]



const VALID_GAMES = ['valorant', 'lol', 'cs2'] as const

export default function DashboardBetPage({ cs2odds, valorantOdds, lolOdds, isConnectSteam }: { cs2odds: any; valorantOdds: any; lolOdds: any; isConnectSteam: any }) {
  const games = [
    { id: 'valorant', name: 'VALORANT', image: '/images/valorant/thumbbig-1370812.webp', connected: true, username: 'Player123#BR1', rank: 'Diamond 2' },
    { id: 'lol', name: 'League of Legends', image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg', connected: false, username: 'Player123#BR1', rank: 'Platinum 1' },
    { id: 'cs2', name: 'Counter-Strike 2', image: '/images/cs2/thumbbig-1183755.webp', connected: isConnectSteam, username: null, rank: null },
  ]
  const session = useSession()
  const params = useParams()
  const router = useRouter()
  const gameId = (params.game as string) || 'valorant'

  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [selectedChallenge, setSelectedChallenge] = useState<any>(null)
  const [isPlacing, setIsPlacing] = useState(false)

  const normalizedGameId = VALID_GAMES.includes(gameId as (typeof VALID_GAMES)[number]) ? gameId : 'valorant'
  const game = games.find(g => g.id === normalizedGameId)!
  // const oddsForGame = normalizedGameId === 'valorant' ? valorantOdds : normalizedGameId === 'lol' ? lolOdds : cs2odds
  // const selectedChallengeObj = selectedChallenge ? oddsForGame.find((c: any) => c.id === selectedChallenge) : null

  useEffect(() => {
    if (!VALID_GAMES.includes(gameId as (typeof VALID_GAMES)[number])) {
      router.replace('/dashboard/valorant/bet')
    }
  }, [gameId, router])

  const handlePlaceBet = async () => {
    if (!selectedAmount || !selectedChallenge) return

    setIsPlacing(true)
    
    const response = await placeDeduce(session.user_id, selectedChallenge.id, selectedAmount)

    if (!response.success) {
      alert(`Erro ao criar aposta: ${response.message}`)
      setIsPlacing(false)
      return
    }
    alert(`Aposta criada com sucesso!\nJogo: ${game.name}\nDesafio: ${selectedChallenge}\nValor: R$ ${selectedAmount.toFixed(2)}`)

    setIsPlacing(false)
    router.push('/dashboard')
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
            <div className="mb-6">
              <AnnouncementBanner items={demoAnnouncements} />
            </div>

            {/* Header */}
            <div className="flex items-center gap-4 mb-8">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                <Image src={game.image} alt={game.name} fill className="object-cover" sizes="64px" quality={80} />
              </div>
              <div>
                <h1 className="text-4xl font-bold text-white mb-1">Deduce — {game.name}</h1>
                <p className="text-gray-400">
                  Escolha um desafio e valor para criar sua aposta em {game.name}.
                </p>
              </div>
            </div>

            {/* Step 1: Select Challenge */}
            <Card className="p-6 mb-6">
              <h2 className="text-xl font-bold text-white mb-4">1. Escolha o Desafio</h2>
              {!game.connected ? (
                <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                  <p className="text-amber-300 text-sm">
                    Você precisa conectar sua conta de {game.name} primeiro.{' '}
                    <Link href={`/games/${normalizedGameId}`} className="underline hover:text-amber-200">
                      Conectar agora
                    </Link>
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {(normalizedGameId === 'valorant' ? valorantOdds : normalizedGameId === 'lol' ? lolOdds : cs2odds).map((challenge: any) => (
                    <button
                      key={challenge.id}
                      onClick={() => setSelectedChallenge(challenge)}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        selectedChallenge === challenge
                          ? 'border-sky-500 bg-sky-500/10'
                          : 'border-slate-700 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="text-white font-semibold mb-1">{challenge.type}</h3>
                          <p className="text-gray-400 text-sm">{challenge.description}</p>
                        </div>
                        <Badge variant={
                          challenge.difficulty === 'Facil' ? 'success'
                          : challenge.difficulty === 'Medio' ? 'info'
                          : challenge.difficulty === 'Difícil' ? 'warning'
                          : 'danger'
                        }>
                          {challenge.difficulty}
                        </Badge>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Multiplicador</span>
                          <span className="text-sky-400 font-bold text-lg">{challenge.odd}x</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </Card>

            {/* Step 2: Select Amount */}
            {game.connected && selectedChallenge && (
              <Card className="p-6 mb-6">
                <h2 className="text-xl font-bold text-white mb-4">2. Escolha o Valor</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
                  {betAmounts.map((amount) => (
                    <button
                      key={amount.value}
                      onClick={() => setSelectedAmount(amount.value)}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        selectedAmount === amount.value
                          ? 'border-sky-500 bg-sky-500/10 text-white'
                          : 'border-slate-700 text-gray-300 hover:border-slate-600'
                      }`}
                    >
                      <div className="text-center">
                        <p className="font-semibold">{amount.label}</p>
                        <p className="text-xs text-gray-500 mt-1">{amount.multiplier}x</p>
                      </div>
                    </button>
                  ))}
                </div>

                {selectedAmount && selectedChallenge && (
                  <Card className="p-6 bg-gradient-to-r from-sky-500/10 to-cyan-500/10 border-sky-500/30">
                    <h3 className="text-lg font-bold text-white mb-4">Resumo da Aposta</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Jogo</span>
                        <span className="text-white font-semibold">{game.name}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Desafio</span>
                        <span className="text-white font-semibold">{selectedChallenge.type}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Valor da Aposta</span>
                        <span className="text-white font-semibold">R$ {selectedAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Multiplicador</span>
                        <span className="text-sky-400 font-semibold">{selectedChallenge.odd}x</span>
                      </div>
                      <div className="pt-3 border-t border-slate-700 flex items-center justify-between">
                        <span className="text-white font-bold">Ganho Potencial</span>
                        <span className="text-green-400 font-bold text-2xl">R$ {(selectedAmount * selectedChallenge.odd).toFixed(2)}</span>
                      </div>
                    </div>
                    <Button
                      className="w-full mt-6"
                      onClick={handlePlaceBet}
                      disabled={isPlacing}
                    >
                      {isPlacing ? 'Criando Aposta...' : 'Confirmar Aposta'}
                    </Button>
                  </Card>
                )}
              </Card>
            )}

            <Card className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">📋 Regras Importantes</h3>
              <ul className="space-y-2 text-gray-300 text-sm">
                <li>• A aposta só é válida para a próxima partida ranqueada que você jogar</li>
                <li>• Você precisa completar o desafio dentro da partida para ganhar</li>
                <li>• O resultado é verificado automaticamente após o término da partida</li>
                <li>• Se você não completar o desafio, perde o valor apostado</li>
                <li>• Você pode ter múltiplas apostas ativas ao mesmo tempo</li>
                <li>• Os ganhos são creditados automaticamente na sua carteira</li>
              </ul>
            </Card>
          </div>
          </main>
          <div className="flex-shrink-0"><Footer /></div>
        </div>
      </div>
    </div>
  )
}
