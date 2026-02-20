'use client'

import { useState, useEffect } from 'react'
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

// Mock Data
const dailyStreak = {
  currentDay: 2,
  rewards: [
    { day: 1, claimed: true, reward: '5 tokens' },
    { day: 2, claimed: false, reward: '10 tokens', isToday: true },
    { day: 3, claimed: false, reward: 'R$ 5,00' },
    { day: 4, claimed: false, reward: '15 tokens' },
    { day: 5, claimed: false, reward: 'R$ 10,00' },
    { day: 6, claimed: false, reward: '25 tokens' },
    { day: 7, claimed: false, reward: 'R$ 25,00' },
  ]
}

const activeBets = [
  {
    id: '1',
    game: 'VALORANT',
    gameImage: '/images/valorant/thumbbig-1370812.webp',
    mode: 'Competitive',
    challenge: 'Vencer partida',
    amount: 10,
    potentialWin: 19,
    status: 'active',
    timeLeft: '23:45:12',
  },
  {
    id: '2',
    game: 'League of Legends',
    gameImage: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
    mode: 'Ranked Solo',
    challenge: 'KDA positivo',
    amount: 25,
    potentialWin: 52.50,
    status: 'in_game',
    matchInfo: { kills: 5, deaths: 2, assists: 8 },
  },
]

const recentMatches = [
  { id: '1', game: 'VALORANT', result: 'win', kills: 22, deaths: 14, assists: 8, kda: 2.14, date: 'Hoje, 14:30', betResult: 'won', amount: 18 },
  { id: '2', game: 'League of Legends', result: 'loss', kills: 8, deaths: 9, assists: 12, kda: 2.22, date: 'Hoje, 12:15', betResult: 'lost', amount: -10 },
  { id: '3', game: 'Counter-Strike 2', result: 'win', kills: 28, deaths: 15, assists: 5, kda: 2.20, date: 'Ontem, 22:00', betResult: 'won', amount: 35 },
]

const missions = [
  { id: '1', title: 'Vença 3 partidas', progress: 2, total: 3, xp: 100, game: 'VALORANT' },
  { id: '2', title: 'Faça 50 abates', progress: 38, total: 50, xp: 150, game: 'League of Legends' },
  { id: '3', title: 'KDA acima de 2.0', progress: 1, total: 1, xp: 75, game: 'Counter-Strike 2', completed: true },
  { id: '4', title: 'Jogue 5 partidas ranqueadas', progress: 3, total: 5, xp: 200, game: 'Qualquer' },
]

const tournaments = [
  { id: '1', name: 'Liga Premier Valorant', game: 'VALORANT', prize: 'R$ 5.000', participants: 128, enrolled: true, position: 15, timeLeft: '2d 14h' },
  { id: '2', name: 'Copa Diamond+', game: 'League of Legends', prize: 'R$ 10.000', participants: 64, enrolled: false, timeLeft: '5d 8h' },
]

// Para testar: mude para true para ver o card "nunca apostou"
const userNeverBet = false

export default function Board() {
  const session = useSession()
  const [streakClaimed, setStreakClaimed] = useState(false)
  
  // Se nunca apostou, automaticamente não tem apostas ativas
  const userActiveBets = userNeverBet ? [] : activeBets

  return (
    <div className="min-h-screen bg-slate-950 flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <HeaderLogged />

        <main className="flex-1 px-6 py-6 overflow-y-auto">
        {/* Email Verification Banner - Mostrar quando email não verificado */}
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

        {/* Quick Action - Bet */}
        <div className="mb-6">
          <Link href="/demo/bet">
            <Card className="p-6 bg-gradient-to-r from-sky-500/10 via-cyan-500/10 to-blue-500/10 border-sky-500/30 hover:border-sky-500/50 transition-all cursor-pointer" hover>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-sky-500/25">
                    🎯
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white mb-1">Bet</h2>
                    <p className="text-gray-400">Faça suas apostas e ganhe recompensas</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sky-400">
                  <span className="font-semibold">Fazer Aposta</span>
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </Card>
          </Link>
        </div>

        {/* Top Section - Streak & Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Daily Streak */}
          <Card className="lg:col-span-2 p-6 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-xl font-bold text-white flex items-center gap-2">
                  🔥 Sequência Diária
                </h2>
                <p className="text-gray-400 text-sm">Jogue todos os dias e ganhe recompensas!</p>
              </div>
              <Button 
                size="sm" 
                disabled={streakClaimed}
                onClick={() => setStreakClaimed(true)}
                className={streakClaimed ? 'opacity-50' : 'animate-pulse'}
              >
                {streakClaimed ? 'Resgatado!' : 'Resgatar'}
              </Button>
            </div>

            <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2">
              {dailyStreak.rewards.map((day, index) => (
                <div
                  key={day.day}
                  className={`flex flex-col items-center min-w-[70px] p-3 rounded-xl border-2 transition-all ${
                    day.claimed
                      ? 'bg-green-500/10 border-green-500/30'
                      : day.isToday
                      ? 'bg-sky-500/10 border-sky-500 shadow-lg shadow-sky-500/20'
                      : 'bg-slate-800/50 border-slate-700'
                  }`}
                >
                  <span className={`text-xs font-medium mb-1 ${day.isToday ? 'text-sky-400' : 'text-gray-500'}`}>
                    {day.isToday ? 'Hoje' : `Dia ${day.day}`}
                  </span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg mb-1 ${
                    day.claimed ? 'bg-green-500' : day.isToday ? 'bg-sky-500' : 'bg-slate-700'
                  }`}>
                    {day.claimed ? '✓' : day.isToday ? '🎁' : '🔒'}
                  </div>
                  <span className={`text-xs text-center ${day.claimed ? 'text-green-400' : day.isToday ? 'text-sky-400' : 'text-gray-500'}`}>
                    {day.reward}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Stats */}
          <Card className="p-6">
            <h3 className="text-lg font-bold text-white mb-4">Resumo da Semana</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Partidas jogadas</span>
                <span className="text-white font-bold">23</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Taxa de vitória</span>
                <span className="text-green-400 font-bold">67%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Ganhos</span>
                <span className="text-green-400 font-bold">+R$ 145,00</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-400">Perdas</span>
                <span className="text-red-400 font-bold">-R$ 65,00</span>
              </div>
              <div className="pt-3 border-t border-slate-700 flex items-center justify-between">
                <span className="text-gray-300 font-medium">Lucro líquido</span>
                <span className="text-green-400 font-bold text-lg">+R$ 80,00</span>
              </div>
            </div>
          </Card>
        </div>

        {/* Active Bets */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-white">Apostas Ativas</h2>
            <Link href="/history" className="text-sky-400 hover:text-sky-300 text-sm">
              Ver histórico →
            </Link>
          </div>

          {userActiveBets.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {userActiveBets.map((bet) => (
                <Card key={bet.id} className="overflow-hidden">
                  <div className="relative h-32 bg-gradient-to-r from-slate-800 to-slate-900">
                    <Image
                      src={bet.gameImage}
                      alt={bet.game}
                      fill
                      className="object-cover object-center"
                      sizes="(max-width: 768px) 100vw, 50vw"
                      priority
                      quality={85}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/70 to-transparent" />
                    <div className="absolute top-3 left-3">
                      <Badge variant={bet.status === 'in_game' ? 'warning' : 'success'}>
                        {bet.status === 'in_game' ? '🎮 Em jogo' : '⏳ Aguardando'}
                      </Badge>
                    </div>
                    <div className="absolute bottom-3 left-3">
                      <p className="text-white font-bold">{bet.game}</p>
                      <p className="text-gray-400 text-sm">{bet.mode}</p>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-gray-400 text-sm">Desafio</p>
                        <p className="text-white font-medium">{bet.challenge}</p>
                      </div>
                      {bet.status === 'in_game' && bet.matchInfo && (
                        <div className="text-right">
                          <p className="text-gray-400 text-sm">KDA Atual</p>
                          <p className="text-white font-medium">
                            <span className="text-green-400">{bet.matchInfo.kills}</span>/
                            <span className="text-red-400">{bet.matchInfo.deaths}</span>/
                            <span className="text-blue-400">{bet.matchInfo.assists}</span>
                          </p>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-between pt-3 border-t border-slate-700">
                      <div>
                        <p className="text-gray-500 text-xs">Apostado</p>
                        <p className="text-white font-medium">R$ {bet.amount.toFixed(2)}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-gray-500 text-xs">Ganho potencial</p>
                        <p className="text-green-400 font-bold">R$ {bet.potentialWin.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          ) : userNeverBet ? (
            // Card especial para quem nunca apostou
            <Card className="p-8 bg-gradient-to-br from-sky-900/20 via-slate-800/50 to-cyan-900/20 border-sky-500/30">
              <div className="flex flex-col md:flex-row items-center gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-sky-500/30">
                  <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div className="text-center md:text-left flex-1">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    Você ainda não fez nenhuma aposta! 🎮
                  </h3>
                  <p className="text-gray-400 mb-4 max-w-lg">
                    Transforme suas partidas em prêmios reais! Conecte sua conta do jogo, escolha um desafio e comece a ganhar jogando o que você já joga.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
                    <Link href="/games">
                      <Button size="lg" className="w-full sm:w-auto">
                        🚀 Fazer minha primeira aposta
                      </Button>
                    </Link>
                    <Link href="/how-it-works">
                      <Button variant="outline" size="lg" className="w-full sm:w-auto">
                        Como funciona?
                      </Button>
                    </Link>
                  </div>
                </div>
                <div className="hidden lg:block text-right">
                  <p className="text-gray-500 text-sm mb-1">Bônus de primeira aposta</p>
                  <p className="text-3xl font-black bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
                    +100%
                  </p>
                  <p className="text-gray-400 text-xs">no seu primeiro depósito</p>
                </div>
              </div>
            </Card>
          ) : (
            // Usuário já apostou antes, mas não tem apostas ativas no momento
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-2xl mx-auto mb-4 flex items-center justify-center">
                <span className="text-3xl">🎯</span>
              </div>
              <p className="text-gray-400 mb-4">Você não tem apostas ativas no momento</p>
              <Link href="/games">
                <Button>Fazer uma nova aposta</Button>
              </Link>
            </Card>
          )}
        </section>

        {/* Games Grid & Missions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Quick Play */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-bold text-white mb-4">Jogar Agora</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { name: 'VALORANT', image: '/images/valorant/thumbbig-1370812.webp', href: '/games/valorant' },
                { name: 'League of Legends', image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg', href: '/games/lol' },
                { name: 'Counter-Strike 2', image: '/images/cs2/thumbbig-1183755.webp', href: '/games/cs2' },
              ].map((game) => (
                <Link key={game.name} href={game.href}>
                  <Card hover className="overflow-hidden group cursor-pointer">
                    <div className="relative h-36">
                      <Image
                        src={game.image}
                        alt={game.name}
                        fill
                        className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 33vw"
                        priority={false}
                        quality={80}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                      <div className="absolute inset-0 flex items-end p-4">
                        <div>
                          <p className="text-white font-bold">{game.name}</p>
                          <p className="text-sky-400 text-sm group-hover:underline">Jogar →</p>
                        </div>
                      </div>
                    </div>
                  </Card>
                </Link>
              ))}
            </div>
          </div>

          {/* Missions */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Missões Diárias</h2>
              <Badge variant="info">+50% XP Premium</Badge>
            </div>
            <Card className="p-4 space-y-3">
              {missions.slice(0, 4).map((mission) => (
                <div 
                  key={mission.id} 
                  className={`p-3 rounded-lg border ${mission.completed ? 'bg-green-500/10 border-green-500/30' : 'bg-slate-800/50 border-slate-700'}`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-sm font-medium ${mission.completed ? 'text-green-400' : 'text-white'}`}>
                      {mission.completed ? '✓ ' : ''}{mission.title}
                    </span>
                    <Badge variant={mission.completed ? 'success' : 'info'} className="text-xs">
                      +{mission.xp} XP
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${mission.completed ? 'bg-green-500' : 'bg-sky-500'}`}
                        style={{ width: `${(mission.progress / mission.total) * 100}%` }}
                      />
                    </div>
                    <span className="text-gray-400 text-xs">{mission.progress}/{mission.total}</span>
                  </div>
                </div>
              ))}
              <Link href="/missions" className="block text-center text-sky-400 hover:text-sky-300 text-sm pt-2">
                Ver todas as missões →
              </Link>
            </Card>
          </div>
        </div>

        {/* Tournaments & Recent Matches */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Tournaments */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Seus Torneios</h2>
              <Link href="/ligas" className="text-sky-400 hover:text-sky-300 text-sm">
                Ver todos →
              </Link>
            </div>
            <div className="space-y-4">
              {tournaments.map((tournament) => (
                <Card key={tournament.id} className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-white font-medium">{tournament.name}</p>
                        {tournament.enrolled && <Badge variant="success">Inscrito</Badge>}
                      </div>
                      <p className="text-gray-400 text-sm">{tournament.game} • {tournament.participants} jogadores</p>
                    </div>
                    <div className="text-right">
                      <p className="text-green-400 font-bold">{tournament.prize}</p>
                      {tournament.enrolled ? (
                        <p className="text-gray-400 text-sm">Posição #{tournament.position}</p>
                      ) : (
                        <p className="text-gray-500 text-sm">Termina em {tournament.timeLeft}</p>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          {/* Recent Matches */}
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Partidas Recentes</h2>
              <button className="text-sky-400 hover:text-sky-300 text-sm flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Atualizar
              </button>
            </div>
            <Card className="overflow-hidden">
              {recentMatches.map((match, index) => (
                <div 
                  key={match.id} 
                  className={`p-4 flex items-center justify-between ${index !== recentMatches.length - 1 ? 'border-b border-slate-700' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      match.result === 'win' ? 'bg-green-500/20' : 'bg-red-500/20'
                    }`}>
                      <span className="text-2xl">{match.result === 'win' ? '🏆' : '💀'}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="text-white font-medium">{match.game}</p>
                        <Badge variant={match.result === 'win' ? 'success' : 'danger'} className="text-xs">
                          {match.result === 'win' ? 'Vitória' : 'Derrota'}
                        </Badge>
                      </div>
                      <p className="text-gray-400 text-sm">
                        <span className="text-green-400">{match.kills}</span>/
                        <span className="text-red-400">{match.deaths}</span>/
                        <span className="text-blue-400">{match.assists}</span>
                        {' • '}{match.date}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`font-bold ${match.betResult === 'won' ? 'text-green-400' : 'text-red-400'}`}>
                      {match.betResult === 'won' ? '+' : ''}{match.amount > 0 ? 'R$ ' : '-R$ '}{Math.abs(match.amount).toFixed(2)}
                    </p>
                    <p className="text-gray-500 text-xs">KDA {match.kda}</p>
                  </div>
                </div>
              ))}
            </Card>
          </section>
        </div>

        {/* CTA Banner */}
        <Card className="p-6 md:p-8 bg-gradient-to-r from-sky-900/30 via-slate-800/50 to-cyan-900/30 border-sky-500/20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Convide amigos e ganhe R$ 10,00!
              </h3>
              <p className="text-gray-400">
                Compartilhe seu link e ganhe R$ 10,00 para cada amigo que se cadastrar e fizer a primeira aposta.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-slate-800 rounded-lg px-4 py-2 flex items-center gap-2">
                <span className="text-gray-400 text-sm">forfeit.gg/r/</span>
                <span className="text-sky-400 font-medium">player123</span>
              </div>
              <Button>Copiar link</Button>
            </div>
          </div>
        </Card>
        </main>

        <Footer />
      </div>
    </div>
  )
}
