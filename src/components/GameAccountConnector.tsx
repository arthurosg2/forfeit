'use client'

import { useState } from 'react'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'

interface GameAccountConnectorProps {
  gameId: string
  gameName: string
  onAccountConnected: (player: any) => void
}

export default function GameAccountConnector({
  gameId,
  gameName,
  onAccountConnected
}: GameAccountConnectorProps) {
  const [username, setUsername] = useState('')
  const [tagLine, setTagLine] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleConnect = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsLoading(true)

    try {
      // Simulated API call - replace with actual API integration
      await new Promise(resolve => setTimeout(resolve, 1500))
      
      // Mock player data
      const player = {
        id: `${gameId}-${Date.now()}`,
        username,
        tagLine,
        gameId,
        level: Math.floor(Math.random() * 400) + 100,
        rank: ['Iron', 'Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master'][Math.floor(Math.random() * 7)],
        winRate: Math.floor(Math.random() * 30) + 45,
        connectedAt: new Date().toISOString()
      }

      onAccountConnected(player)
    } catch (err) {
      setError('Erro ao conectar conta. Verifique seus dados e tente novamente.')
    } finally {
      setIsLoading(false)
    }
  }

  const getPlaceholders = () => {
    switch (gameId) {
      case 'valorant':
        return { username: 'Seu Riot ID', tagLine: '#BR1' }
      case 'league-of-legends':
        return { username: 'Seu Riot ID', tagLine: '#BR1' }
      case 'cs2':
        return { username: 'Seu Steam ID', tagLine: '' }
      default:
        return { username: 'Nome de usuário', tagLine: 'Tag' }
    }
  }

  const placeholders = getPlaceholders()
  const showTagLine = gameId !== 'cs2'

  return (
    <Card className="p-8">
      <div className="text-center mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center">
          <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-white mb-2">
          Conectar conta de {gameName}
        </h2>
        <p className="text-gray-400">
          Vincule sua conta para começar a jogar valendo
        </p>
      </div>

      <form onSubmit={handleConnect} className="space-y-6">
        {error && (
          <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-4">
            <p className="text-red-400 text-center text-sm">{error}</p>
          </div>
        )}

        <div className={`grid gap-4 ${showTagLine ? 'grid-cols-3' : 'grid-cols-1'}`}>
          <div className={showTagLine ? 'col-span-2' : ''}>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              {gameId === 'cs2' ? 'Steam ID ou URL do Perfil' : 'Riot ID'}
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder={placeholders.username}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
              required
            />
          </div>

          {showTagLine && (
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Tag
              </label>
              <input
                type="text"
                value={tagLine}
                onChange={(e) => setTagLine(e.target.value)}
                placeholder={placeholders.tagLine}
                className="w-full px-4 py-3 bg-slate-800/50 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500 focus:ring-1 focus:ring-sky-500 transition-colors"
                required
              />
            </div>
          )}
        </div>

        <Button
          type="submit"
          disabled={isLoading}
          className="w-full"
          size="lg"
        >
          {isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
              Conectando...
            </span>
          ) : (
            'Conectar conta'
          )}
        </Button>

        <div className="text-center">
          <p className="text-gray-500 text-sm">
            Ao conectar, você concorda com nossos{' '}
            <a href="/terms" className="text-sky-400 hover:text-sky-300">
              Termos de Uso
            </a>
          </p>
        </div>
      </form>

      {/* Security Info */}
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
              Utilizamos a API oficial do jogo. Nunca pedimos sua senha.
            </p>
          </div>
        </div>
      </div>
    </Card>
  )
}
