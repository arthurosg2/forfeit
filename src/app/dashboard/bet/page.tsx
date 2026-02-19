'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { demoAnnouncements } from '@/lib/demoAnnouncements'

// Mock data
const games = [
  {
    id: 'valorant',
    name: 'VALORANT',
    image: '/images/valorant/thumbbig-1370812.webp',
    connected: true,
    username: 'Player123#BR1',
    rank: 'Diamond 2',
  },
  {
    id: 'lol',
    name: 'League of Legends',
    image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
    connected: true,
    username: 'Player123#BR1',
    rank: 'Platinum 1',
  },
  {
    id: 'cs2',
    name: 'Counter-Strike 2',
    image: '/images/cs2/thumbbig-1183755.webp',
    connected: false,
    username: null,
    rank: null,
  },
]

const betAmounts = [
  { value: 5, label: 'R$ 5,00', multiplier: 1.8 },
  { value: 10, label: 'R$ 10,00', multiplier: 1.9 },
  { value: 25, label: 'R$ 25,00', multiplier: 2.0 },
  { value: 50, label: 'R$ 50,00', multiplier: 2.1 },
  { value: 100, label: 'R$ 100,00', multiplier: 2.2 },
  { value: 200, label: 'R$ 200,00', multiplier: 2.5 },
]

const challenges = {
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

export default function BetPage() {
  const router = useRouter()
  const [selectedGame, setSelectedGame] = useState<string | null>(null)
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null)
  const [isPlacing, setIsPlacing] = useState(false)

  const game = selectedGame ? games.find(g => g.id === selectedGame) : null
  const gameChallenges = selectedGame ? challenges[selectedGame as keyof typeof challenges] || [] : []
  const selectedChallengeData = selectedChallenge ? gameChallenges.find(c => c.id === selectedChallenge) : null

  const potentialWin = selectedAmount && selectedChallengeData
    ? selectedAmount * selectedChallengeData.multiplier
    : 0

  const handlePlaceBet = async () => {
    if (!selectedGame || !selectedAmount || !selectedChallenge) return

    setIsPlacing(true)
    // Simular criação de aposta
    setTimeout(() => {
      alert(`Aposta criada com sucesso!\nJogo: ${game?.name}\nDesafio: ${selectedChallengeData?.name}\nValor: R$ ${selectedAmount.toFixed(2)}\nGanho potencial: R$ ${potentialWin.toFixed(2)}`)
      setIsPlacing(false)
      router.push('/dashboard')
    }, 1500)
  }

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />

      <div className="flex-1 flex flex-col min-h-screen">
        <HeaderLogged />

        <main className="flex-1 px-6 py-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
            {/* Announcement Banner */}
            <div className="mb-6">
              <AnnouncementBanner items={demoAnnouncements} />
            </div>

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">Fazer Aposta</h1>
              <p className="text-gray-400">
                Escolha um jogo, desafio e valor para criar sua aposta. Ganhe recompensas baseadas no seu desempenho.
              </p>
            </div>

            {/* Step 1: Select Game */}
            <Card className="p-6 mb-6">
              <h2 className="text-xl font-bold text-white mb-4">1. Escolha o Jogo</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {games.map((g) => (
                  <button
                    key={g.id}
                    onClick={() => {
                      setSelectedGame(g.id)
                      setSelectedChallenge(null)
                    }}
                    className={`relative h-32 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedGame === g.id
                        ? 'border-sky-500 shadow-lg shadow-sky-500/50'
                        : 'border-slate-700 hover:border-slate-600'
                    } ${!g.connected ? 'opacity-50 cursor-not-allowed' : ''}`}
                    disabled={!g.connected}
                  >
                    <Image src={g.image} alt={g.name} fill className="object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />
                    <div className="absolute bottom-3 left-3 right-3">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-white font-bold">{g.name}</h3>
                        {!g.connected && (
                          <Badge variant="default">Não conectado</Badge>
                        )}
                      </div>
                      {g.connected && (
                        <p className="text-gray-300 text-sm">{g.username} • {g.rank}</p>
                      )}
                    </div>
                  </button>
                ))}
              </div>
              {selectedGame && !game?.connected && (
                <div className="mt-4 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                  <p className="text-amber-300 text-sm">
                    Você precisa conectar sua conta de {game?.name} primeiro.{' '}
                    <Link href={`/games/${selectedGame}`} className="underline hover:text-amber-200">
                      Conectar agora
                    </Link>
                  </p>
                </div>
              )}
            </Card>

            {/* Step 2: Select Challenge */}
            {selectedGame && game?.connected && (
              <Card className="p-6 mb-6">
                <h2 className="text-xl font-bold text-white mb-4">2. Escolha o Desafio</h2>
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
                        <Badge variant={challenge.difficulty === 'Fácil' ? 'success' : challenge.difficulty === 'Médio' ? 'info' : challenge.difficulty === 'Difícil' ? 'warning' : 'danger'}>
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
              </Card>
            )}

            {/* Step 3: Select Amount */}
            {selectedGame && game?.connected && selectedChallenge && (
              <Card className="p-6 mb-6">
                <h2 className="text-xl font-bold text-white mb-4">3. Escolha o Valor</h2>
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

                {/* Bet Summary */}
                {selectedAmount && selectedChallengeData && (
                  <Card className="p-6 bg-gradient-to-r from-sky-500/10 to-cyan-500/10 border-sky-500/30">
                    <h3 className="text-lg font-bold text-white mb-4">Resumo da Aposta</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400">Jogo</span>
                        <span className="text-white font-semibold">{game?.name}</span>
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

            {/* Rules */}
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
  )
}
