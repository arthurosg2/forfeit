'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { demoAnnouncements } from '@/lib/demoAnnouncements'
import { useSession } from '../SessionProvider'

// Mock user data
const userData = {
  name: 'Jogador',
  username: 'player123',
  email: 'player123@email.com',
  avatar: null,
  level: 15,
  xp: 2450,
  xpTonextLevelXp: 3000,
  joinedAt: '15 de Janeiro, 2024',
  country: 'Brasil',
  bio: 'Jogador competitivo de VALORANT e LoL. Sempre buscando melhorar e ganhar!',
}

const walletData = {
  balance: 1250.00,
  tokens: 45,
  totalDeposited: 2500.00,
  totalWithdrawn: 1800.00,
}

const statsData = {
  totalBets: 156,
  totalWins: 98,
  totalLosses: 58,
  winRate: 63,
  totalWagered: 4580.00,
  totalWon: 5230.00,
  netProfit: 650.00,
  biggestWin: 250.00,
  currentStreak: 4,
  bestStreak: 12,
}

const achievements = [
  { id: '1', name: 'Primeira Vitória', description: 'Ganhe sua primeira aposta', icon: '🏆', unlocked: true, date: '15/01/2024' },
  { id: '2', name: 'Sequência de 5', description: 'Vença 5 apostas seguidas', icon: '🔥', unlocked: true, date: '22/01/2024' },
  { id: '3', name: 'High Roller', description: 'Aposte R$ 100 em uma única partida', icon: '💎', unlocked: true, date: '28/01/2024' },
  { id: '4', name: 'Veterano', description: 'Complete 100 apostas', icon: '⭐', unlocked: true, date: '30/01/2024' },
  { id: '5', name: 'Lenda', description: 'Alcance o nível 25', icon: '👑', unlocked: false, progress: 60 },
  { id: '6', name: 'Milionário', description: 'Acumule R$ 10.000 em ganhos', icon: '💰', unlocked: false, progress: 52 },
]

const connectedGames = [
  { id: 'valorant', name: 'VALORANT', connected: true, username: 'Player123#BR1', rank: 'Diamond 2', image: '/images/valorant/thumbbig-1370812.webp' },
  { id: 'lol', name: 'League of Legends', connected: true, username: 'Player123#BR1', rank: 'Platinum 1', image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg' },
  { id: 'cs2', name: 'Counter-Strike 2', connected: false, username: null, rank: null, image: '/images/cs2/thumbbig-1183755.webp' },
]

const recentActivity = [
  { id: '1', type: 'win', game: 'VALORANT', amount: 45.50, date: 'Há 2 horas' },
  { id: '2', type: 'win', game: 'League of Legends', amount: 32.00, date: 'Há 5 horas' },
  { id: '3', type: 'loss', game: 'VALORANT', amount: -25.00, date: 'Há 8 horas' },
  { id: '4', type: 'deposit', amount: 100.00, date: 'Ontem' },
  { id: '5', type: 'win', game: 'VALORANT', amount: 88.00, date: 'Ontem' },
  { id: '6', type: 'achievement', name: 'Veterano', date: '2 dias atrás' },
]

export default function ProfilePage({ walletInfo }: { walletInfo: any }) {
  const session = useSession()
  const [activeTab, setActiveTab] = useState<'overview' | 'stats' | 'achievements' | 'games'>('overview')

  return (
    <div className="flex-1 min-h-0 min-w-0 flex bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-0 min-w-0">
        <HeaderLogged userName={session.userName} discriminator={session.discriminator} nextLevelXp={session.nextLevelXp} xp={session.xp} level={session.level} />
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
        <main className="flex-1 px-4 py-4 sm:px-6 sm:py-6">
          <div className="container-responsive">
          {/* Email Verification Banner */}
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

          {/* Profile Header */}
          <div className="relative mb-8">
            {/* Cover */}
            <div className="h-48 rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-700"></div>
              <div className="absolute inset-0 bg-[url('/images/valorant/thumbbig-1370812.webp')] bg-cover bg-center opacity-20"></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
            </div>

            {/* Profile Info */}
            <div className="relative -mt-20 px-6 flex flex-col md:flex-row items-start md:items-end gap-6">
              {/* Avatar */}
              <div className="relative">
                <div className="w-32 h-32 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-5xl font-bold border-4 border-slate-950 shadow-xl">
                  {session.userName.charAt(0).toUpperCase()}
                </div>
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-green-500 rounded-full border-4 border-slate-950"></div>
              </div>

              {/* Info */}
              <div className="flex-1 pb-2">
                <div className="flex flex-wrap items-center gap-3 mb-2">
                  <h1 className="text-3xl font-bold text-white">{session.userName}</h1>
                  <Badge variant="info">Nível {session.level}</Badge>
                </div>
                <p className="text-gray-400 mb-1">@{session.userName+session.discriminator}</p>
                <p className="text-gray-500 text-sm">Membro desde {session.createdAt.toLocaleDateString()} • {userData.country}</p>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <Link href="/dashboard/profile/edit">
                  <Button variant="outline">Editar Perfil</Button>
                </Link>
                <Button variant="ghost">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                </Button>
              </div>
            </div>
          </div>

          {/* Bio */}
          {userData.bio && (
            <Card className="p-4 mb-6">
              <p className="text-gray-300">{userData.bio}</p>
            </Card>
          )}

          {/* XP Progress */}
          <Card className="p-4 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-400">Progresso para Nível {session.level + 1}</span>
              <span className="text-sky-400 font-medium">{session.xp} / {session.nextLevelXp} XP</span>
            </div>
            <div className="h-3 w-full bg-slate-700 rounded-full overflow-hidden" role="progressbar" aria-valuenow={session.xp} aria-valuemin={0} aria-valuemax={session.nextLevelXp}>
              <div
                className="h-full min-w-0 max-w-full bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full transition-all duration-300"
                style={{ width: session.nextLevelXp > 0 ? `${Math.min(100, Math.max(0, (session.xp / session.nextLevelXp) * 100))}%` : '0%' }}
              />
            </div>
          </Card>

          {/* Tabs */}
          <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
            {[
              { id: 'overview', label: 'Visão Geral' },
              { id: 'stats', label: 'Estatísticas' },
              { id: 'achievements', label: 'Conquistas' },
              { id: 'games', label: 'Jogos Conectados' },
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
              </button>
            ))}
          </div>

          {/* Tab Content */}
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Quick Stats */}
              <Card className="p-6">
                <h3 className="text-lg font-bold text-white mb-4">Resumo</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Total de Apostas</span>
                    <span className="text-white font-bold">{statsData.totalBets}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Taxa de Vitória</span>
                    <span className="text-green-400 font-bold">{statsData.winRate}%</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Lucro Total</span>
                    <span className={`font-bold ${statsData.netProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {statsData.netProfit >= 0 ? '+' : ''}R$ {statsData.netProfit.toFixed(2)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400">Sequência Atual</span>
                    <span className="text-amber-400 font-bold">🔥 {statsData.currentStreak}</span>
                  </div>
                </div>
              </Card>

              {/* Wallet */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">Carteira</h3>
                  <Link href="/wallet" className="text-sky-400 hover:text-sky-300 text-sm">Ver mais →</Link>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-gradient-to-r from-sky-500/10 to-cyan-500/10 rounded-xl border border-sky-500/20">
                    <p className="text-gray-400 text-sm">Saldo Disponível</p>
                    <p className="text-3xl font-bold text-white">R$ {walletInfo.balance.toFixed(2)}</p>
                  </div>
                </div>
                <div className="mt-4 flex gap-2">
                  <Link href="/dashboard/deposit" className="flex-1">
                    <Button className="w-full" size="sm">Depositar</Button>
                  </Link>
                  <Link href="/dashboard/withdraw" className="flex-1">
                    <Button variant="outline" className="w-full" size="sm">Sacar</Button>
                  </Link>
                </div>
              </Card>

              {/* Recent Activity */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-white">Atividade Recente</h3>
                  <Link href="/history" className="text-sky-400 hover:text-sky-300 text-sm">Ver mais →</Link>
                </div>
                <div className="space-y-3">
                  {recentActivity.slice(0, 5).map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between py-2 border-b border-slate-700 last:border-0">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                          activity.type === 'win' ? 'bg-green-500/20 text-green-400' :
                          activity.type === 'loss' ? 'bg-red-500/20 text-red-400' :
                          activity.type === 'deposit' ? 'bg-sky-500/20 text-sky-400' :
                          'bg-amber-500/20 text-amber-400'
                        }`}>
                          {activity.type === 'win' && '🏆'}
                          {activity.type === 'loss' && '💀'}
                          {activity.type === 'deposit' && '💰'}
                          {activity.type === 'achievement' && '⭐'}
                        </div>
                        <div>
                          <p className="text-white text-sm">
                            {activity.type === 'win' && `Vitória em ${activity.game}`}
                            {activity.type === 'loss' && `Derrota em ${activity.game}`}
                            {activity.type === 'deposit' && 'Depósito'}
                            {activity.type === 'achievement' && `Conquista: ${activity.name}`}
                          </p>
                          <p className="text-gray-500 text-xs">{activity.date}</p>
                        </div>
                      </div>
                      {activity.amount && (
                        <span className={`font-medium ${activity.amount >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                          {activity.amount >= 0 ? '+' : ''}R$ {Math.abs(activity.amount).toFixed(2)}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          )}

          {activeTab === 'stats' && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
              <Card className="p-4 text-center">
                <p className="text-gray-400 text-sm">Total Apostado</p>
                <p className="text-2xl font-bold text-white">R$ {statsData.totalWagered.toFixed(2)}</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-gray-400 text-sm">Total Ganho</p>
                <p className="text-2xl font-bold text-green-400">R$ {statsData.totalWon.toFixed(2)}</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-gray-400 text-sm">Vitórias</p>
                <p className="text-2xl font-bold text-green-400">{statsData.totalWins}</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-gray-400 text-sm">Derrotas</p>
                <p className="text-2xl font-bold text-red-400">{statsData.totalLosses}</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-gray-400 text-sm">Taxa de Vitória</p>
                <p className="text-2xl font-bold text-sky-400">{statsData.winRate}%</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-gray-400 text-sm">Maior Ganho</p>
                <p className="text-2xl font-bold text-amber-400">R$ {statsData.biggestWin.toFixed(2)}</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-gray-400 text-sm">Melhor Sequência</p>
                <p className="text-2xl font-bold text-purple-400">{statsData.bestStreak} vitórias</p>
              </Card>
              <Card className="p-4 text-center">
                <p className="text-gray-400 text-sm">Lucro Líquido</p>
                <p className={`text-2xl font-bold ${statsData.netProfit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {statsData.netProfit >= 0 ? '+' : ''}R$ {statsData.netProfit.toFixed(2)}
                </p>
              </Card>
            </div>
          )}

          {activeTab === 'achievements' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement) => (
                <Card 
                  key={achievement.id} 
                  className={`p-4 ${achievement.unlocked ? '' : 'opacity-60'}`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-2xl ${
                      achievement.unlocked 
                        ? 'bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30' 
                        : 'bg-slate-800 border border-slate-700'
                    }`}>
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-white font-medium">{achievement.name}</h4>
                        {achievement.unlocked && (
                          <Badge variant="success" className="text-xs">Desbloqueado</Badge>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm">{achievement.description}</p>
                      {achievement.unlocked ? (
                        <p className="text-gray-500 text-xs mt-1">{achievement.date}</p>
                      ) : (
                        <div className="mt-2">
                          <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-sky-500 rounded-full"
                              style={{ width: `${achievement.progress}%` }}
                            />
                          </div>
                          <p className="text-gray-500 text-xs mt-1">{achievement.progress}% completo</p>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {activeTab === 'games' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {connectedGames.map((game) => (
                <Card key={game.id} className="overflow-hidden">
                  <div className="relative h-32">
                    <Image src={game.image} alt={game.name} fill className="object-cover" sizes="(max-width: 768px) 100vw, 33vw" quality={85} loading="lazy" />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <Badge variant={game.connected ? 'success' : 'default'}>
                        {game.connected ? 'Conectado' : 'Não conectado'}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-4">
                    <h4 className="text-white font-bold mb-1">{game.name}</h4>
                    {game.connected ? (
                      <>
                        <p className="text-gray-400 text-sm">{game.username}</p>
                        <p className="text-sky-400 text-sm font-medium">{game.rank}</p>
                        <div className="mt-3 flex gap-2">
                          <Link href={`/dashboard/${game.id}/stats`} className="flex-1">
                            <Button variant="outline" size="sm" className="w-full">Ver Stats</Button>
                          </Link>
                          <Button variant="ghost" size="sm" className="text-red-400 hover:text-red-300">
                            Desconectar
                          </Button>
                        </div>
                      </>
                    ) : (
                      <>
                        <p className="text-gray-500 text-sm mb-3">Conecte sua conta para jogar</p>
                        <Link href={`/games/${game.id}`}>
                          <Button size="sm" className="w-full">Conectar</Button>
                        </Link>
                      </>
                    )}
                  </div>
                </Card>
              ))}
            </div>
          )}
          </div>
        </main>
        <Footer />
        </div>
      </div>
    </div>
  )
}
