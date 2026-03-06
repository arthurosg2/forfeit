'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import { useSession } from '../../SessionProvider'

const gameData: Record<string, { name: string; image: string }> = {
  valorant: {
    name: 'VALORANT',
    image: '/images/valorant/thumbbig-1370812.webp',
  },
  lol: {
    name: 'League of Legends',
    image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
  },
  cs2: {
    name: 'Counter-Strike 2',
    image: '/images/cs2/thumbbig-1183755.webp',
  },
}

const dailyMissions = [
  { id: '1', title: 'Vença 3 partidas', progress: 2, total: 3, xp: 100, reward: '5 tokens', difficulty: 'easy' },
  { id: '2', title: 'Faça 50 abates', progress: 38, total: 50, xp: 150, reward: '10 tokens', difficulty: 'medium' },
  { id: '3', title: 'KDA acima de 2.0 em 2 partidas', progress: 1, total: 2, xp: 200, reward: 'R$ 5,00', difficulty: 'hard' },
  { id: '4', title: 'Ganhe uma aposta de R$ 20+', progress: 0, total: 1, xp: 75, reward: '3 tokens', difficulty: 'easy' },
  { id: '5', title: 'Jogue 5 partidas ranqueadas', progress: 3, total: 5, xp: 125, reward: '8 tokens', difficulty: 'medium' },
  { id: '6', title: 'Seja MVP em uma partida', progress: 0, total: 1, xp: 250, reward: 'R$ 10,00', difficulty: 'hard' },
]

const weeklyMissions = [
  { id: 'w1', title: 'Vença 15 partidas', progress: 8, total: 15, xp: 500, reward: 'R$ 25,00', difficulty: 'medium' },
  { id: 'w2', title: 'Aposte R$ 100 no total', progress: 65, total: 100, xp: 400, reward: '50 tokens', difficulty: 'medium' },
  { id: 'w3', title: 'Alcance 5 vitórias seguidas', progress: 3, total: 5, xp: 750, reward: 'R$ 50,00', difficulty: 'hard' },
]

const rewardLadder = [
  { level: 1, xpRequired: 200, reward: '5 tokens', claimed: true },
  { level: 2, xpRequired: 500, reward: '10 tokens', claimed: true },
  { level: 3, xpRequired: 800, reward: 'R$ 5,00', claimed: false, current: true },
  { level: 4, xpRequired: 1100, reward: '15 tokens', claimed: false },
  { level: 5, xpRequired: 1400, reward: 'R$ 10,00', claimed: false },
  { level: 6, xpRequired: 1700, reward: '25 tokens', claimed: false },
  { level: 7, xpRequired: 2000, reward: 'R$ 25,00', claimed: false },
]

export default function GameMissionsPage() {
  const session = useSession()
  const params = useParams()
  const gameId = params.game as string
  const game = gameData[gameId] || gameData.valorant
  
  const currentXP = 650
  const nextLevelXP = 800

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400 bg-green-500/10'
      case 'medium': return 'text-yellow-400 bg-yellow-500/10'
      case 'hard': return 'text-red-400 bg-red-500/10'
      default: return 'text-gray-400 bg-gray-500/10'
    }
  }

  const getDifficultyLabel = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'Fácil'
      case 'medium': return 'Médio'
      case 'hard': return 'Difícil'
      default: return difficulty
    }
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
        />        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
        <main className="flex-1 py-4 sm:py-6 min-w-0">
          <div className="container-responsive">
          <div className="mb-6">
            <EmailVerificationBanner
              email={session.email}
              isVerified={session.isVerified}
              onResendEmail={() => alert('Email de verificação reenviado!')}
            />
          </div>
          {/* Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8">
            <div className="flex items-center gap-3 sm:gap-4 min-w-0">
              <div className="relative w-12 h-12 sm:w-16 sm:h-16 rounded-xl overflow-hidden flex-shrink-0">
                <Image src={game.image} alt={game.name} fill className="object-cover" sizes="(max-width: 640px) 48px, 64px" quality={80} />
              </div>
              <div className="min-w-0">
                <h1 className="text-xl sm:text-2xl font-bold text-white truncate">Missões - {game.name}</h1>
                <p className="text-gray-400 text-sm">Complete missões e ganhe recompensas</p>
              </div>
            </div>
            <div className="text-left sm:text-right flex-shrink-0">
              <p className="text-gray-400 text-sm">Novas missões em</p>
              <p className="text-lg sm:text-xl font-bold text-sky-400">4h 23m 12s</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
            {/* Main Content - Missions */}
            <div className="lg:col-span-2 space-y-6">
              {/* Daily Missions */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">📋</span>
                    <h2 className="text-lg font-bold text-white">Missões Diárias</h2>
                  </div>
                  <Badge variant="info">+50% XP Premium</Badge>
                </div>

                <div className="space-y-3">
                  {dailyMissions.map((mission) => {
                    const isCompleted = mission.progress >= mission.total
                    return (
                      <div 
                        key={mission.id} 
                        className={`p-4 rounded-xl border transition-all ${
                          isCompleted 
                            ? 'bg-green-500/10 border-green-500/30' 
                            : 'bg-slate-800/50 border-slate-700 hover:border-slate-600'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className={`text-sm font-medium ${isCompleted ? 'text-green-400' : 'text-white'}`}>
                                {isCompleted ? '✓ ' : ''}{mission.title}
                              </span>
                              <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${getDifficultyColor(mission.difficulty)}`}>
                                {getDifficultyLabel(mission.difficulty)}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 sm:gap-4 mt-2">
                              <div className="flex-1 min-w-0 h-2 bg-slate-700 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full transition-all ${isCompleted ? 'bg-green-500' : 'bg-sky-500'}`}
                                  style={{ width: `${Math.min((mission.progress / mission.total) * 100, 100)}%` }}
                                />
                              </div>
                              <span className="text-gray-400 text-sm whitespace-nowrap flex-shrink-0">
                                {mission.progress}/{mission.total}
                              </span>
                            </div>
                          </div>
                          <div className="text-left sm:text-right flex-shrink-0">
                            <div className="flex items-center gap-1 text-sky-400 text-sm font-medium">
                              <span>+{mission.xp} XP</span>
                            </div>
                            <div className="text-yellow-400 text-xs mt-1">
                              🎁 {mission.reward}
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </Card>

              {/* Weekly Missions */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">🏆</span>
                    <h2 className="text-lg font-bold text-white">Missões Semanais</h2>
                  </div>
                  <span className="text-gray-400 text-sm">Reinicia em 3d 14h</span>
                </div>

                <div className="space-y-3">
                  {weeklyMissions.map((mission) => {
                    const isCompleted = mission.progress >= mission.total
                    const percentage = Math.min((mission.progress / mission.total) * 100, 100)
                    return (
                      <div 
                        key={mission.id} 
                        className={`p-4 rounded-xl border ${
                          isCompleted 
                            ? 'bg-green-500/10 border-green-500/30' 
                            : 'bg-gradient-to-r from-slate-800/50 to-slate-800/30 border-slate-700'
                        }`}
                      >
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center gap-2 mb-1">
                              <span className={`font-medium text-sm ${isCompleted ? 'text-green-400' : 'text-white'}`}>
                                {isCompleted ? '✓ ' : ''}{mission.title}
                              </span>
                              <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${getDifficultyColor(mission.difficulty)}`}>
                                {getDifficultyLabel(mission.difficulty)}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 sm:gap-4 mt-2">
                              <div className="flex-1 min-w-0 h-3 bg-slate-700 rounded-full overflow-hidden">
                                <div 
                                  className={`h-full rounded-full transition-all ${isCompleted ? 'bg-green-500' : 'bg-gradient-to-r from-sky-500 to-cyan-500'}`}
                                  style={{ width: `${percentage}%` }}
                                />
                              </div>
                              <span className="text-gray-400 text-sm whitespace-nowrap flex-shrink-0">
                                {typeof mission.progress === 'number' && typeof mission.total === 'number' 
                                  ? `${mission.progress}/${mission.total}`
                                  : `${mission.progress}/${mission.total}`
                                }
                              </span>
                            </div>
                          </div>
                          <div className="text-left sm:text-right flex-shrink-0">
                            <div className="flex items-center gap-1 text-sky-400 font-medium">
                              <span>+{mission.xp} XP</span>
                            </div>
                            <div className="text-yellow-400 text-sm mt-1 font-medium">
                              🎁 {mission.reward}
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </Card>
            </div>

            {/* Sidebar - Reward Ladder */}
            <div>
              <Card className="p-6 sticky top-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-bold text-white">Escada de Recompensas</h2>
                  <Badge variant="warning">2 disponíveis</Badge>
                </div>

                {/* XP Progress */}
                <div className="mb-6 p-4 bg-slate-800/50 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-gray-400 text-sm">XP Atual</span>
                    <span className="text-sky-400 font-bold">{currentXP} XP</span>
                  </div>
                  <div className="h-3 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-sky-500 to-cyan-500 rounded-full"
                      style={{ width: `${(currentXP / nextLevelXP) * 100}%` }}
                    />
                  </div>
                  <p className="text-gray-500 text-xs mt-2">
                    {nextLevelXP - currentXP} XP para o próximo nível
                  </p>
                </div>

                {/* Ladder */}
                <div className="space-y-3">
                  {rewardLadder.map((level, index) => (
                    <div 
                      key={level.level}
                      className={`flex items-center gap-3 p-3 rounded-lg border ${
                        level.claimed 
                          ? 'bg-green-500/10 border-green-500/30'
                          : level.current
                          ? 'bg-sky-500/10 border-sky-500/50'
                          : 'bg-slate-800/30 border-slate-700'
                      }`}
                    >
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold ${
                        level.claimed 
                          ? 'bg-green-500 text-white'
                          : level.current
                          ? 'bg-sky-500 text-white'
                          : 'bg-slate-700 text-gray-400'
                      }`}>
                        {level.claimed ? '✓' : level.level}
                      </div>
                      <div className="flex-1">
                        <p className={`text-sm font-medium ${level.claimed ? 'text-green-400' : level.current ? 'text-white' : 'text-gray-400'}`}>
                          {level.reward}
                        </p>
                        <p className="text-xs text-gray-500">{level.xpRequired} XP</p>
                      </div>
                      {level.current && !level.claimed && (
                        <Button size="sm" className="text-xs">Resgatar</Button>
                      )}
                    </div>
                  ))}
                </div>

                <p className="text-center text-gray-500 text-xs mt-4">
                  Premium: +50% XP em todas as missões
                </p>
              </Card>
            </div>
          </div>
          </div>
        </main>
        <Footer />
        </div>
      </div>
    </div>
  )
}
