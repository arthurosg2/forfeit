'use client'

import { useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

interface Player {
  id: string
  username: string
  tagLine?: string
  gameId: string
  level: number
  rank: string
  winRate: number
}

interface BettingInterfaceProps {
  gameId: string
  gameName: string
  player: Player
  onBetPlaced: (bet: any) => void
}

const betOptions = [
  { value: 5, label: 'R$ 5,00', multiplier: 1.8 },
  { value: 10, label: 'R$ 10,00', multiplier: 1.9 },
  { value: 25, label: 'R$ 25,00', multiplier: 2.0 },
  { value: 50, label: 'R$ 50,00', multiplier: 2.1 },
  { value: 100, label: 'R$ 100,00', multiplier: 2.2 },
]

const challenges = [
  { id: 'win', name: 'Vencer a partida', description: 'Ganhe a próxima partida ranqueada', multiplier: 1.0 },
  { id: 'win-kda', name: 'Vencer com KDA positivo', description: 'Ganhe com mais kills + assists que deaths', multiplier: 1.2 },
  { id: 'mvp', name: 'Vencer como MVP', description: 'Ganhe sendo o MVP da partida', multiplier: 1.5 },
  { id: 'streak', name: 'Sequência de 2 vitórias', description: 'Ganhe 2 partidas seguidas', multiplier: 2.5 },
]

export default function BettingInterface({
  gameId,
  gameName,
  player,
  onBetPlaced
}: BettingInterfaceProps) {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(null)
  const [selectedChallenge, setSelectedChallenge] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const selectedBetOption = betOptions.find(opt => opt.value === selectedAmount)
  const selectedChallengeOption = challenges.find(c => c.id === selectedChallenge)

  const calculatePotentialWin = () => {
    if (!selectedBetOption || !selectedChallengeOption) return 0
    return (selectedAmount! * selectedBetOption.multiplier * selectedChallengeOption.multiplier).toFixed(2)
  }

  const handlePlaceBet = async () => {
    if (!selectedAmount || !selectedChallenge) {
      setError('Selecione um valor e um desafio')
      return
    }

    setError('')
    setIsLoading(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))

      const bet = {
        id: `bet-${Date.now()}`,
        playerId: player.id,
        gameId,
        amount: selectedAmount,
        challenge: selectedChallenge,
        potentialWin: parseFloat(calculatePotentialWin()),
        status: 'pending',
        createdAt: new Date().toISOString()
      }

      onBetPlaced(bet)
    } catch (err) {
      setError('Erro ao criar aposta. Tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Player Card */}
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-xl flex items-center justify-center text-white text-xl font-bold">
              {player.username.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-white font-bold text-lg">
                {player.username}
                {player.tagLine && <span className="text-gray-400">#{player.tagLine}</span>}
              </h3>
              <p className="text-gray-400 text-sm">
                Nível {player.level} • {player.rank} • {player.winRate}% WR
              </p>
            </div>
          </div>
          <Badge variant="success">Conectado</Badge>
        </div>
      </Card>

      {/* Bet Amount Selection */}
      <Card className="p-6">
        <h3 className="text-white font-bold text-lg mb-4">Valor da aposta</h3>
        <div className="grid grid-cols-5 gap-3">
          {betOptions.map((option) => (
            <button
              key={option.value}
              onClick={() => setSelectedAmount(option.value)}
              className={`p-4 rounded-xl border-2 transition-all ${
                selectedAmount === option.value
                  ? 'border-sky-500 bg-sky-500/10 text-sky-400'
                  : 'border-slate-700 bg-slate-800/50 text-white hover:border-slate-600'
              }`}
            >
              <span className="font-bold">{option.label}</span>
              <p className="text-xs text-gray-400 mt-1">x{option.multiplier}</p>
            </button>
          ))}
        </div>
      </Card>

      {/* Challenge Selection */}
      <Card className="p-6">
        <h3 className="text-white font-bold text-lg mb-4">Escolha seu desafio</h3>
        <div className="space-y-3">
          {challenges.map((challenge) => (
            <button
              key={challenge.id}
              onClick={() => setSelectedChallenge(challenge.id)}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                selectedChallenge === challenge.id
                  ? 'border-sky-500 bg-sky-500/10'
                  : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-white font-medium">{challenge.name}</h4>
                  <p className="text-gray-400 text-sm">{challenge.description}</p>
                </div>
                <Badge variant={challenge.multiplier > 1.5 ? 'warning' : 'info'}>
                  x{challenge.multiplier}
                </Badge>
              </div>
            </button>
          ))}
        </div>
      </Card>

      {/* Summary & Confirm */}
      <Card className="p-6">
        <h3 className="text-white font-bold text-lg mb-4">Resumo da aposta</h3>
        
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4 mb-4">
            <p className="text-red-400 text-center text-sm">{error}</p>
          </div>
        )}

        <div className="space-y-3 mb-6">
          <div className="flex justify-between text-gray-400">
            <span>Jogo</span>
            <span className="text-white">{gameName}</span>
          </div>
          <div className="flex justify-between text-gray-400">
            <span>Valor apostado</span>
            <span className="text-white">
              {selectedAmount ? `R$ ${selectedAmount.toFixed(2)}` : '-'}
            </span>
          </div>
          <div className="flex justify-between text-gray-400">
            <span>Desafio</span>
            <span className="text-white">
              {selectedChallengeOption?.name || '-'}
            </span>
          </div>
          <div className="border-t border-slate-700 pt-3 flex justify-between">
            <span className="text-gray-400">Ganho potencial</span>
            <span className="text-green-400 font-bold text-xl">
              R$ {calculatePotentialWin()}
            </span>
          </div>
        </div>

        <Button
          onClick={handlePlaceBet}
          disabled={isLoading || !selectedAmount || !selectedChallenge}
          className="w-full"
          size="lg"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Criando aposta...
            </span>
          ) : (
            'Confirmar aposta'
          )}
        </Button>

        <p className="text-gray-500 text-xs text-center mt-4">
          Ao confirmar, você concorda que a aposta é irrevogável e que o resultado será determinado pelo jogo.
        </p>
      </Card>

      {/* Rules */}
      <Card className="p-6 bg-amber-900/10 border-amber-500/20">
        <h4 className="text-amber-400 font-bold mb-3 flex items-center gap-2">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Regras importantes
        </h4>
        <ul className="text-amber-300/80 text-sm space-y-2">
          <li>• A partida deve ser iniciada em até 10 minutos após criar a aposta</li>
          <li>• Partidas abandonadas ou com remake não contam</li>
          <li>• O resultado é verificado automaticamente via API oficial</li>
          <li>• Ganhos são creditados automaticamente após confirmação</li>
        </ul>
      </Card>
    </div>
  )
}
