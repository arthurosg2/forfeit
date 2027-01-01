'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import Image from 'next/image'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { demoAnnouncements } from '@/lib/demoAnnouncements'
import { useSession } from '../../SessionProvider'

// Mock data - será substituído por dados reais da API
const gameData: Record<string, { name: string; image: string; color: string }> = {
  valorant: {
    name: 'VALORANT',
    image: '/images/valorant/thumbbig-1370812.webp',
    color: 'from-red-500 to-rose-600',
  },
  lol: {
    name: 'League of Legends',
    image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
    color: 'from-blue-500 to-indigo-600',
  },
  cs2: {
    name: 'Counter-Strike 2',
    image: '/images/cs2/thumbbig-1183755.webp',
    color: 'from-orange-500 to-amber-600',
  },
}

const statsOverview = {
  totalBets: 47,
  totalWagered: 1250.00,
  totalWon: 1580.00,
  totalLost: 520.00,
  netProfit: 330.00,
  winRate: 68,
  avgBetValue: 26.60,
  biggestWin: 150.00,
  currentStreak: 3,
  bestStreak: 7,
}

const monthlyStats = [
  { month: 'Jan', wagered: 180, won: 220, profit: 40 },
  { month: 'Fev', wagered: 250, won: 310, profit: 60 },
  { month: 'Mar', wagered: 320, won: 280, profit: -40 },
  { month: 'Abr', wagered: 200, won: 350, profit: 150 },
  { month: 'Mai', wagered: 300, won: 420, profit: 120 },
]

const recentBets = [
  { id: '1', date: 'Hoje, 14:30', challenge: 'Vencer partida', amount: 25, result: 'won', profit: 22.50, kda: '18/5/12' },
  { id: '2', date: 'Hoje, 12:15', challenge: 'KDA positivo', amount: 15, result: 'won', profit: 12.75, kda: '12/8/15' },
  { id: '3', date: 'Ontem, 22:00', challenge: 'Vencer partida', amount: 30, result: 'lost', profit: -30, kda: '8/14/6' },
  { id: '4', date: 'Ontem, 20:30', challenge: '10+ abates', amount: 20, result: 'won', profit: 18, kda: '15/9/8' },
  { id: '5', date: 'Ontem, 18:45', challenge: 'KDA acima de 2.0', amount: 35, result: 'won', profit: 31.50, kda: '22/7/11' },
  { id: '6', date: '27/01, 16:20', challenge: 'Vencer partida', amount: 25, result: 'lost', profit: -25, kda: '10/12/9' },
  { id: '7', date: '27/01, 14:00', challenge: 'MVP da partida', amount: 50, result: 'won', profit: 75, kda: '28/4/16' },
  { id: '8', date: '26/01, 21:30', challenge: 'Vencer partida', amount: 20, result: 'won', profit: 18, kda: '16/11/8' },
]

const challengeStats = [
  { challenge: 'Vencer partida', total: 25, wins: 18, winRate: 72, profit: 180 },
  { challenge: 'KDA positivo', total: 12, wins: 9, winRate: 75, profit: 85 },
  { challenge: '10+ abates', total: 6, wins: 5, winRate: 83, profit: 45 },
  { challenge: 'MVP da partida', total: 4, wins: 2, winRate: 50, profit: 20 },
]

export default function GameStatsPage() {
  const session = useSession()
  const params = useParams()
  const gameId = params.game as string
  const game = gameData[gameId] || gameData.valorant
  
  const [period, setPeriod] = useState<'week' | 'month' | 'all'>('month')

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
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden">
                <Image src={game.image} alt={game.name} fill className="object-cover" sizes="64px" quality={80} />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">{game.name}</h1>
                <p className="text-gray-400">Estatísticas da plataforma ForFeit</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2 bg-slate-800 rounded-lg p-1">
              {(['week', 'month', 'all'] as const).map((p) => (
                <button
                  key={p}
                  onClick={() => setPeriod(p)}
                  className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                    period === p
                      ? 'bg-sky-500 text-white'
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  {p === 'week' ? '7 dias' : p === 'month' ? '30 dias' : 'Tudo'}
                </button>
              ))}
            </div>
          </div>

          {/* Stats Overview Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 mb-8">
            <Card className="p-4">
              <p className="text-gray-400 text-sm mb-1">Total Apostado</p>
              <p className="text-2xl font-bold text-white">R$ {statsOverview.totalWagered.toFixed(2)}</p>
            </Card>
            <Card className="p-4">
              <p className="text-gray-400 text-sm mb-1">Total Ganho</p>
              <p className="text-2xl font-bold text-green-400">R$ {statsOverview.totalWon.toFixed(2)}</p>
            </Card>
            <Card className="p-4">
              <p className="text-gray-400 text-sm mb-1">Total Perdido</p>
              <p className="text-2xl font-bold text-red-400">R$ {statsOverview.totalLost.toFixed(2)}</p>
            </Card>
            <Card className="p-4">
              <p className="text-gray-400 text-sm mb-1">Lucro Líquido</p>
              <p className={`text-2xl font-bold ${statsOverview.netProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {statsOverview.netProfit >= 0 ? '+' : ''}R$ {statsOverview.netProfit.toFixed(2)}
              </p>
            </Card>
            <Card className="p-4">
              <p className="text-gray-400 text-sm mb-1">Taxa de Vitória</p>
              <p className="text-2xl font-bold text-sky-400">{statsOverview.winRate}%</p>
            </Card>
          </div>

          {/* Second Row Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <Card className="p-4 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-sky-500/20 flex items-center justify-center">
                  <span className="text-2xl">🎮</span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Total de Apostas</p>
                  <p className="text-xl font-bold text-white">{statsOverview.totalBets}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <span className="text-2xl">🏆</span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Maior Ganho</p>
                  <p className="text-xl font-bold text-green-400">R$ {statsOverview.biggestWin.toFixed(2)}</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                  <span className="text-2xl">🔥</span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Sequência Atual</p>
                  <p className="text-xl font-bold text-amber-400">{statsOverview.currentStreak} vitórias</p>
                </div>
              </div>
            </Card>
            <Card className="p-4 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <span className="text-2xl">⭐</span>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Melhor Sequência</p>
                  <p className="text-xl font-bold text-purple-400">{statsOverview.bestStreak} vitórias</p>
                </div>
              </div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
            {/* Performance by Challenge */}
            <Card className="p-6">
              <h3 className="text-lg font-bold text-white mb-4">Performance por Desafio</h3>
              <div className="space-y-4">
                {challengeStats.map((stat, index) => (
                  <div key={index} className="p-3 bg-slate-800/50 rounded-lg">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-white font-medium text-sm">{stat.challenge}</span>
                      <Badge variant={stat.profit >= 0 ? 'success' : 'danger'} className="text-xs">
                        {stat.profit >= 0 ? '+' : ''}R$ {stat.profit}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-xs">
                      <span className="text-gray-400">{stat.total} apostas</span>
                      <span className="text-green-400">{stat.wins} vitórias</span>
                      <span className="text-sky-400">{stat.winRate}% win rate</span>
                    </div>
                    <div className="mt-2 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full"
                        style={{ width: `${stat.winRate}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Monthly Chart */}
            <Card className="lg:col-span-2 p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Evolução Mensal</h3>
                <div className="flex items-center gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-sky-500 rounded-full"></div>
                    <span className="text-gray-400">Apostado</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                    <span className="text-gray-400">Ganho</span>
                  </div>
                </div>
              </div>
              
              {/* Simple Bar Chart */}
              <div className="flex items-end justify-between gap-2 h-48 mt-4">
                {monthlyStats.map((month, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex gap-1 items-end h-40">
                      <div 
                        className="flex-1 bg-sky-500/50 rounded-t"
                        style={{ height: `${(month.wagered / 420) * 100}%` }}
                      />
                      <div 
                        className="flex-1 bg-green-500/50 rounded-t"
                        style={{ height: `${(month.won / 420) * 100}%` }}
                      />
                    </div>
                    <span className="text-gray-500 text-xs">{month.month}</span>
                    <span className={`text-xs font-medium ${month.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {month.profit >= 0 ? '+' : ''}{month.profit}
                    </span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Recent Bets History */}
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-white">Histórico de Apostas</h3>
              <Link href="/history" className="text-sky-400 hover:text-sky-300 text-sm">
                Ver histórico completo →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-700">
                    <th className="text-left py-3 px-4 text-gray-400 text-sm font-medium">Data</th>
                    <th className="text-left py-3 px-4 text-gray-400 text-sm font-medium">Desafio</th>
                    <th className="text-left py-3 px-4 text-gray-400 text-sm font-medium">Valor</th>
                    <th className="text-left py-3 px-4 text-gray-400 text-sm font-medium">KDA</th>
                    <th className="text-left py-3 px-4 text-gray-400 text-sm font-medium">Resultado</th>
                    <th className="text-right py-3 px-4 text-gray-400 text-sm font-medium">Lucro</th>
                  </tr>
                </thead>
                <tbody>
                  {recentBets.map((bet) => (
                    <tr key={bet.id} className="border-b border-slate-800 hover:bg-slate-800/30">
                      <td className="py-3 px-4 text-gray-400 text-sm">{bet.date}</td>
                      <td className="py-3 px-4 text-white text-sm">{bet.challenge}</td>
                      <td className="py-3 px-4 text-white text-sm">R$ {bet.amount.toFixed(2)}</td>
                      <td className="py-3 px-4">
                        <span className="text-sm">
                          <span className="text-green-400">{bet.kda.split('/')[0]}</span>
                          <span className="text-gray-500">/</span>
                          <span className="text-red-400">{bet.kda.split('/')[1]}</span>
                          <span className="text-gray-500">/</span>
                          <span className="text-blue-400">{bet.kda.split('/')[2]}</span>
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <Badge variant={bet.result === 'won' ? 'success' : 'danger'} className="text-xs">
                          {bet.result === 'won' ? 'Vitória' : 'Derrota'}
                        </Badge>
                      </td>
                      <td className={`py-3 px-4 text-right font-medium ${bet.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                        {bet.profit >= 0 ? '+' : ''}R$ {bet.profit.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
          </div>
        </main>
        <Footer />
        </div>
      </div>
    </div>
  )
}
