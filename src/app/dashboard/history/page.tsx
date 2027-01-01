'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import { demoAnnouncements } from '@/lib/demoAnnouncements'
import { useSession } from '../SessionProvider'

// Mock data
const betHistory = [
  {
    id: '1',
    game: 'VALORANT',
    gameImage: '/images/valorant/thumbbig-1370812.webp',
    mode: 'Competitive',
    challenge: 'Vencer partida',
    betAmount: 25.00,
    result: 'won',
    winAmount: 47.50,
    date: 'Hoje, 14:30',
    matchStats: { kills: 22, deaths: 14, assists: 8, kda: 2.14 },
  },
  {
    id: '2',
    game: 'League of Legends',
    gameImage: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
    mode: 'Ranked Solo',
    challenge: 'KDA positivo',
    betAmount: 15.00,
    result: 'lost',
    winAmount: 0,
    date: 'Hoje, 12:15',
    matchStats: { kills: 8, deaths: 9, assists: 12, kda: 2.22 },
  },
  {
    id: '3',
    game: 'Counter-Strike 2',
    gameImage: '/images/cs2/thumbbig-1183755.webp',
    mode: 'Competitive',
    challenge: 'Fazer 20+ kills',
    betAmount: 30.00,
    result: 'won',
    winAmount: 58.50,
    date: 'Ontem, 22:00',
    matchStats: { kills: 28, deaths: 15, assists: 5, kda: 2.20 },
  },
  {
    id: '4',
    game: 'VALORANT',
    gameImage: '/images/valorant/thumb-1920-354904.jpeg',
    mode: 'Competitive',
    challenge: 'MVP da partida',
    betAmount: 20.00,
    result: 'won',
    winAmount: 38.00,
    date: 'Ontem, 18:45',
    matchStats: { kills: 18, deaths: 10, assists: 12, kda: 3.00 },
  },
  {
    id: '5',
    game: 'League of Legends',
    gameImage: '/images/lol/kaisa-lol-685@5@l-thumb.jpg',
    mode: 'Ranked Solo',
    challenge: 'Vencer partida',
    betAmount: 10.00,
    result: 'lost',
    winAmount: 0,
    date: 'Ontem, 16:20',
    matchStats: { kills: 5, deaths: 8, assists: 3, kda: 1.00 },
  },
  {
    id: '6',
    game: 'VALORANT',
    gameImage: '/images/valorant/thumbbig-1321613.webp',
    mode: 'Competitive',
    challenge: 'KDA acima de 2.0',
    betAmount: 35.00,
    result: 'won',
    winAmount: 66.50,
    date: '2 dias atrás, 20:10',
    matchStats: { kills: 25, deaths: 11, assists: 9, kda: 3.09 },
  },
]

const transactionHistory = [
  { id: '1', type: 'deposit', amount: 100.00, date: '15/02/2024', time: '14:30', description: 'Depósito via PIX', status: 'completed' },
  { id: '2', type: 'withdrawal', amount: -50.00, date: '14/02/2024', time: '18:45', description: 'Saque para conta bancária', status: 'completed' },
  { id: '3', type: 'bet_win', amount: 45.50, date: '14/02/2024', time: '14:30', description: 'Vitória em VALORANT', status: 'completed' },
  { id: '4', type: 'bet_loss', amount: -25.00, date: '13/02/2024', time: '12:15', description: 'Derrota em League of Legends', status: 'completed' },
  { id: '5', type: 'token_purchase', amount: -30.00, date: '12/02/2024', time: '16:20', description: 'Compra de 10 tokens', status: 'completed' },
  { id: '6', type: 'mission_reward', amount: 15.00, date: '11/02/2024', time: '10:00', description: 'Recompensa de missão diária', status: 'completed' },
  { id: '7', type: 'deposit', amount: 200.00, date: '10/02/2024', time: '09:15', description: 'Depósito via cartão', status: 'pending' },
  { id: '8', type: 'bet_win', amount: 58.50, date: '10/02/2024', time: '22:00', description: 'Vitória em Counter-Strike 2', status: 'completed' },
]

const matchHistory = [
  {
    id: '1',
    game: 'VALORANT',
    gameImage: '/images/valorant/thumbbig-1370812.webp',
    result: 'win',
    score: '13-8',
    date: 'Hoje, 14:30',
    duration: '32 min',
    stats: { kills: 22, deaths: 14, assists: 8, kda: 2.14, acs: 245 },
  },
  {
    id: '2',
    game: 'League of Legends',
    gameImage: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
    result: 'loss',
    score: 'DEFEAT',
    date: 'Hoje, 12:15',
    duration: '28 min',
    stats: { kills: 8, deaths: 9, assists: 12, kda: 2.22, cs: 185 },
  },
  {
    id: '3',
    game: 'Counter-Strike 2',
    gameImage: '/images/cs2/thumbbig-1183755.webp',
    result: 'win',
    score: '16-12',
    date: 'Ontem, 22:00',
    duration: '45 min',
    stats: { kills: 28, deaths: 15, assists: 5, kda: 2.20, adr: 95 },
  },
  {
    id: '4',
    game: 'VALORANT',
    gameImage: '/images/valorant/thumb-1920-354904.jpeg',
    result: 'win',
    score: '13-6',
    date: 'Ontem, 18:45',
    duration: '25 min',
    stats: { kills: 18, deaths: 10, assists: 12, kda: 3.00, acs: 278 },
  },
]

export default function HistoryPage() {
  const session = useSession()
  const [activeTab, setActiveTab] = useState<'bets' | 'transactions' | 'matches'>('bets')
  const [filterGame, setFilterGame] = useState<string>('all')
  const [filterResult, setFilterResult] = useState<string>('all')

  const filteredBets = betHistory.filter((bet) => {
    if (filterGame !== 'all' && bet.game !== filterGame) return false
    if (filterResult !== 'all' && bet.result !== filterResult) return false
    return true
  })

  const filteredMatches = matchHistory.filter((match) => {
    if (filterGame !== 'all' && match.game !== filterGame) return false
    if (filterResult !== 'all' && match.result !== filterResult) return false
    return true
  })

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return '💰'
      case 'withdrawal':
        return '💸'
      case 'bet_win':
        return '🏆'
      case 'bet_loss':
        return '💀'
      case 'token_purchase':
        return '🎫'
      case 'mission_reward':
        return '⭐'
      default:
        return '📌'
    }
  }

  const getTransactionColor = (type: string) => {
    if (type === 'bet_win' || type === 'mission_reward' || type === 'deposit') {
      return 'text-green-400'
    }
    if (type === 'bet_loss' || type === 'withdrawal' || type === 'token_purchase') {
      return 'text-red-400'
    }
    return 'text-gray-400'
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
        <main className="flex-1 px-4 py-4 sm:px-6 sm:py-6">
          <div className="container-responsive">
            <div className="mb-6">
              <EmailVerificationBanner
                email={session.email}
                isVerified={session.isVerified}
                onResendEmail={() => alert('Email de verificação reenviado!')}
              />
            </div>
            {/* Announcement Banner */}
            <div className="mb-6">
              <AnnouncementBanner items={demoAnnouncements} />
            </div>

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">Histórico</h1>
              <p className="text-gray-400">
                Visualize todas as suas apostas, transações e partidas jogadas na plataforma.
              </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {[
                { id: 'bets', label: 'Apostas', count: betHistory.length },
                { id: 'transactions', label: 'Transações', count: transactionHistory.length },
                { id: 'matches', label: 'Partidas', count: matchHistory.length },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'bg-sky-500 text-white'
                      : 'bg-slate-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                  <span className="ml-2 text-xs opacity-75">({tab.count})</span>
                </button>
              ))}
            </div>

            {/* Filters */}
            {(activeTab === 'bets' || activeTab === 'matches') && (
              <div className="flex flex-wrap gap-3 mb-6">
                <select
                  value={filterGame}
                  onChange={(e) => setFilterGame(e.target.value)}
                  className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-sky-500"
                >
                  <option value="all">Todos os jogos</option>
                  <option value="VALORANT">VALORANT</option>
                  <option value="League of Legends">League of Legends</option>
                  <option value="Counter-Strike 2">Counter-Strike 2</option>
                </select>
                <select
                  value={filterResult}
                  onChange={(e) => setFilterResult(e.target.value)}
                  className="px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-sky-500"
                >
                  <option value="all">Todos os resultados</option>
                  <option value="won">Vitórias</option>
                  <option value="lost">Derrotas</option>
                </select>
              </div>
            )}

            {/* Tab Content */}
            {activeTab === 'bets' && (
              <Card className="p-6">
                <div className="space-y-4">
                  {filteredBets.map((bet) => (
                    <div
                      key={bet.id}
                      className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image src={bet.gameImage} alt={bet.game} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" quality={85} loading="lazy" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-white font-semibold">{bet.game}</h3>
                          <Badge variant={bet.result === 'won' ? 'success' : 'danger'}>
                            {bet.result === 'won' ? 'Vitória' : 'Derrota'}
                          </Badge>
                        </div>
                        <p className="text-gray-400 text-sm">{bet.challenge} • {bet.mode}</p>
                        <p className="text-gray-500 text-xs mt-1">{bet.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-400 text-sm">Aposta</p>
                        <p className="text-white font-medium">R$ {bet.betAmount.toFixed(2)}</p>
                        {bet.result === 'won' && (
                          <>
                            <p className="text-green-400 text-sm mt-1">Ganho</p>
                            <p className="text-green-400 font-bold">+R$ {bet.winAmount.toFixed(2)}</p>
                          </>
                        )}
                      </div>
                      <div className="text-right">
                        <p className="text-gray-400 text-sm">KDA</p>
                        <p className="text-white font-medium">{bet.matchStats.kda.toFixed(2)}</p>
                        <p className="text-gray-500 text-xs mt-1">
                          {bet.matchStats.kills}/{bet.matchStats.deaths}/{bet.matchStats.assists}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === 'transactions' && (
              <Card className="p-6">
                <div className="space-y-3">
                  {transactionHistory.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center text-2xl">
                          {getTransactionIcon(transaction.type)}
                        </div>
                        <div>
                          <p className="text-white font-medium">{transaction.description}</p>
                          <p className="text-gray-500 text-sm">{transaction.date} às {transaction.time}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {transaction.status === 'pending' && (
                          <Badge variant="warning">Pendente</Badge>
                        )}
                        <span className={`font-bold text-lg ${getTransactionColor(transaction.type)}`}>
                          {transaction.amount >= 0 ? '+' : ''}R$ {Math.abs(transaction.amount).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === 'matches' && (
              <Card className="p-6">
                <div className="space-y-4">
                  {filteredMatches.map((match) => (
                    <div
                      key={match.id}
                      className="flex items-center gap-4 p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                        <Image src={match.gameImage} alt={match.game} fill className="object-cover" sizes="(max-width: 768px) 100vw, 50vw" quality={85} loading="lazy" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h3 className="text-white font-semibold">{match.game}</h3>
                          <Badge variant={match.result === 'win' ? 'success' : 'danger'}>
                            {match.result === 'win' ? 'Vitória' : 'Derrota'}
                          </Badge>
                        </div>
                        <p className="text-gray-400 text-sm">
                          {match.score} • {match.duration}
                        </p>
                        <p className="text-gray-500 text-xs mt-1">{match.date}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-400 text-sm">KDA</p>
                        <p className="text-white font-medium">{match.stats.kda.toFixed(2)}</p>
                        <p className="text-gray-500 text-xs mt-1">
                          {match.stats.kills}/{match.stats.deaths}/{match.stats.assists}
                        </p>
                      </div>
                      {match.game === 'VALORANT' && 'acs' in match.stats && (
                        <div className="text-right">
                          <p className="text-gray-400 text-sm">ACS</p>
                          <p className="text-white font-medium">{match.stats.acs}</p>
                        </div>
                      )}
                      {match.game === 'League of Legends' && 'cs' in match.stats && (
                        <div className="text-right">
                          <p className="text-gray-400 text-sm">CS</p>
                          <p className="text-white font-medium">{match.stats.cs}</p>
                        </div>
                      )}
                      {match.game === 'Counter-Strike 2' && 'adr' in match.stats && (
                        <div className="text-right">
                          <p className="text-gray-400 text-sm">ADR</p>
                          <p className="text-white font-medium">{match.stats.adr}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </div>
        </main>
        <Footer />
        </div>
      </div>
    </div>
  )
}
