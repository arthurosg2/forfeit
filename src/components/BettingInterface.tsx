'use client'

import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { useState } from 'react'

interface BettingInterfaceProps {
  gameId: string
  gameName: string
  player: { id?: string; steamId?: string; name?: string; [key: string]: unknown }
  onBetPlaced: (bet: { id: string; value: number; challenge: string }) => void
}

const PRESET_VALUES = [5, 10, 25, 50, 100, 250, 500, 1000]
const CHALLENGE_OPTIONS: Record<string, string[]> = {
  'counter-strike-2': [
    'Ganhe a partida',
    'Faça 20+ eliminações',
    'Faça 25+ eliminações',
    'Faça 30+ eliminações',
    'Alcance pontuação mínima',
    'Suba de patente',
  ],
  'league-of-legends': [
    'Ganhe a partida',
    'Faça 5+ kills',
    'Faça 10+ assists',
    'Não morra nas primeiras 15 min',
    'Destrua o nexus em menos de 25 min',
  ],
  valorant: [
    'Ganhe a partida',
    'Faça 15+ eliminações',
    'Faça 20+ eliminações',
    'Ganhe 13 rounds',
  ],
}

const DEFAULT_CHALLENGES = ['Ganhe a partida', 'Complete o desafio', 'Alcance o objetivo']

export default function BettingInterface({ gameId, gameName, player, onBetPlaced }: BettingInterfaceProps) {
  const [value, setValue] = useState<number>(10)
  const [customValue, setCustomValue] = useState('')
  const [challenge, setChallenge] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const challenges = CHALLENGE_OPTIONS[gameId] ?? DEFAULT_CHALLENGES
  const displayValue = customValue ? Number(customValue) || value : value

  async function handleSubmit() {
    if (displayValue <= 0) return
    setIsSubmitting(true)
    try {
      const selectedChallenge = challenge || challenges[0]
      const betId = `bet-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
      onBetPlaced({ id: betId, value: displayValue, challenge: selectedChallenge })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="p-8">
      <h2 className="text-2xl font-bold text-white mb-6">
        Fazer aposta em {gameName}
      </h2>
      <p className="text-gray-400 mb-6">
        Olá, {player?.name || 'Jogador'}! Escolha o valor e o desafio para sua aposta.
      </p>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Valor da aposta (R$)
          </label>
          <div className="flex flex-wrap gap-2 mb-3">
            {PRESET_VALUES.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => {
                  setValue(v)
                  setCustomValue('')
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  !customValue && value === v
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white'
                    : 'bg-slate-800 text-gray-300 hover:bg-slate-700'
                }`}
              >
                R$ {v}
              </button>
            ))}
          </div>
          <input
            type="number"
            min={1}
            placeholder="Ou digite um valor"
            value={customValue}
            onChange={(e) => setCustomValue(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/80 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Desafio
          </label>
          <select
            value={challenge}
            onChange={(e) => setChallenge(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800/80 border border-slate-600 rounded-xl text-white focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
          >
            {challenges.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <Button
          onClick={handleSubmit}
          disabled={isSubmitting || displayValue <= 0}
          className="w-full"
          size="lg"
        >
          {isSubmitting ? 'Criando aposta...' : `Apostar R$ ${displayValue}`}
        </Button>
      </div>
    </Card>
  )
}
