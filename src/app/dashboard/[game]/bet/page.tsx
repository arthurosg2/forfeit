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

const Footer = dynamic(() => import('@/components/Footer'), { ssr: true })

const games = [
  { id: 'valorant', name: 'VALORANT', image: '/images/valorant/thumbbig-1370812.webp', connected: true, username: 'Player123#BR1', rank: 'Diamond 2' },
  { id: 'lol', name: 'League of Legends', image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg', connected: true, username: 'Player123#BR1', rank: 'Platinum 1' },
  { id: 'cs2', name: 'Counter-Strike 2', image: '/images/cs2/thumbbig-1183755.webp', connected: false, username: null, rank: null },
]

const betAmounts = [
  { value: 5, label: 'R$ 5,00', multiplier: 1.8 },
  { value: 10, label: 'R$ 10,00', multiplier: 1.9 },
  { value: 25, label: 'R$ 25,00', multiplier: 2.0 },
  { value: 50, label: 'R$ 50,00', multiplier: 2.1 },
  { value: 100, label: 'R$ 100,00', multiplier: 2.2 },
  { value: 200, label: 'R$ 200,00', multiplier: 2.5 },
]

const challenges: Record<string, Array<{ id: string; name: string; description: string; multiplier: number; difficulty: string }>> = {
  valorant: [
    { id: 'win', name: 'Vencer a partida', description: 'Ganhe a próxima partida ranqueada', multiplier: 1.0, difficulty: 'Fácil' },
    { id: 'kda', name: 'KDA positivo', description: 'Termine com mais kills + assists que deaths', multiplier: 1.2, difficulty: 'Médio' },
    { id: 'mvp', name: 'MVP da partida', description: 'Seja o melhor jogador da partida', multiplier: 1.5, difficulty: 'Difícil' },
    { id: 'ace', name: 'Fazer um Ace', description: 'Elimine todos os 5 oponentes em um round', multiplier: 3.0, difficulty: 'Muito Difícil' },
    { id: 'streak', name: 'Sequência de 2 vitórias', description: 'Ganhe 2 partidas ranqueadas seguidas', multiplier: 2.5, difficulty: 'Difícil' },
  ],
  lol: [
    { id: 'win', name: 'Vencer a partida', description: 'Ganhe a próxima partida ranqueada', multiplier: 1.0, difficulty: 'Fácil' },
    { id: 'kda', name: 'KDA acima de 3.0', description: 'Termine com KDA maior que 3.0', multiplier: 1.3, difficulty: 'Médio' },
    { id: 'mvp', name: 'S ou S+', description: 'Receba nota S ou S+ na partida', multiplier: 1.8, difficulty: 'Difícil' },
    { id: 'pentakill', name: 'Pentakill', description: 'Faça um pentakill na partida', multiplier: 5.0, difficulty: 'Muito Difícil' },
    { id: 'streak', name: 'Sequência de 3 vitórias', description: 'Ganhe 3 partidas ranqueadas seguidas', multiplier: 3.0, difficulty: 'Muito Difícil' },
  ],
  cs2: [
    { id: 'win', name: 'Vencer a partida', description: 'Ganhe a próxima partida competitiva', multiplier: 1.0, difficulty: 'Fácil' },
    { id: 'kills', name: '30+ eliminações', description: 'Faça pelo menos 30 eliminações', multiplier: 1.4, difficulty: 'Médio' },
    { id: 'mvp', name: 'MVP da partida', description: 'Seja o melhor jogador da partida', multiplier: 1.6, difficulty: 'Difícil' },
    { id: 'ace', name: 'Fazer um Ace', description: 'Elimine todos os 5 oponentes em um round', multiplier: 4.0, difficulty: 'Muito Difícil' },
    { id: 'streak', name: 'Sequência de 2 vitórias', description: 'Ganhe 2 partidas competitivas seguidas', multiplier: 2.8, difficulty: 'Difícil' },
  ],
}

const VALID_GAMES = ['valorant', 'lol', 'cs2'] as const

export default function DashboardBetPage() {
  const session = useSession()
  const params = useParams()
  const router = useRouter()
  const gameId = (params.game as string) || 'valorant'

  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null)
  const [isPlacing, setIsPlacing] = useState(false)

  const normalizedGameId = VALID_GAMES.includes(gameId as (typeof VALID_GAMES)[number]) ? gameId : 'valorant'
  const game = games.find(g => g.id === normalizedGameId)!
  const gameChallenges = challenges[normalizedGameId] || []
  const selectedChallengeData = selectedChallenge ? gameChallenges.find(c => c.id === selectedChallenge) : null

  const potentialWin = selectedAmount && selectedChallengeData
    ? selectedAmount * selectedChallengeData.multiplier
    : 0

  useEffect(() => {
    if (!VALID_GAMES.includes(gameId as (typeof VALID_GAMES)[number])) {
      router.replace('/dashboard/valorant/bet')
    }
  }, [gameId, router])

  const handlePlaceBet = async () => {
    if (!selectedAmount || !selectedChallenge) return

    setIsPlacing(true)
    setTimeout(() => {
      alert(`Aposta criada com sucesso!\nJogo: ${game.name}\nDesafio: ${selectedChallengeData?.name}\nValor: R$ ${selectedAmount.toFixed(2)}\nGanho potencial: R$ ${potentialWin.toFixed(2)}`)
      setIsPlacing(false)
      router.push('/dashboard')
    }, 1500)
  }

  return (
    <div className="flex-1 min-h-0 min-w-0 flex bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-0 min-w-0">
        <HeaderLogged userName={session.userName} discriminator={session.discriminator} />
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
        <main className="flex-1 px-4 py-4 sm:px-6 sm:py-6">
          <div className="max-w-6xl mx-auto">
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
                  {gameChallenges.map((challenge) => (
                    <button
                      key={challenge.id}
                      onClick={() => setSelectedChallenge(challenge.id)}
                      className={`p-4 rounded-lg border-2 text-left transition-all ${
                        selectedChallenge === challenge.id
                          ? 'border-sky-500 bg-sky-500/10'
                          : 'border-slate-700 hover:border-slate-600'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <h3 className="text-white font-semibold mb-1">{challenge.name}</h3>
                          <p className="text-gray-400 text-sm">{challenge.description}</p>
                        </div>
                        <Badge variant={
                          challenge.difficulty === 'Fácil' ? 'success'
                          : challenge.difficulty === 'Médio' ? 'info'
                          : challenge.difficulty === 'Difícil' ? 'warning'
                          : 'danger'
                        }>
                          {challenge.difficulty}
                        </Badge>
                      </div>
                      <div className="mt-3 flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Multiplicador</span>
                        <span className="text-sky-400 font-bold text-lg">{challenge.multiplier}x</span>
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

                {selectedAmount && selectedChallengeData && (
                  <Card className="p-6 bg-gradient-to-r from-sky-500/10 to-cyan-500/10 border-sky-500/30">
                    <h3 className="text-lg font-bold text-white mb-4">Resumo da Aposta</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Jogo</span>
                        <span className="text-white font-semibold">{game.name}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Desafio</span>
                        <span className="text-white font-semibold">{selectedChallengeData.name}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Valor da Aposta</span>
                        <span className="text-white font-semibold">R$ {selectedAmount.toFixed(2)}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Multiplicador</span>
                        <span className="text-sky-400 font-semibold">{selectedChallengeData.multiplier}x</span>
                      </div>
                      <div className="pt-3 border-t border-slate-700 flex items-center justify-between">
                        <span className="text-white font-bold">Ganho Potencial</span>
                        <span className="text-green-400 font-bold text-2xl">R$ {potentialWin.toFixed(2)}</span>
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
        <Footer />
        </div>
      </div>
    </div>
  )
}
