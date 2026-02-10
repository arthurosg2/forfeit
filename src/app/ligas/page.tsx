'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

const leagues = [
  {
    id: 'valorant-premier',
    game: 'VALORANT',
    name: 'Liga Premier Valorant',
    description: 'Competição semanal com os melhores jogadores',
    prize: 'R$ 5.000',
    participants: 128,
    maxParticipants: 128,
    startDate: '2026-02-01',
    status: 'inscricoes',
    image: '/images/valorant/thumbbig-1370812.webp',
    entryFee: 'R$ 25,00',
  },
  {
    id: 'lol-diamond',
    game: 'League of Legends',
    name: 'Copa Diamond+',
    description: 'Torneio exclusivo para Diamond e acima',
    prize: 'R$ 10.000',
    participants: 45,
    maxParticipants: 64,
    startDate: '2026-02-05',
    status: 'inscricoes',
    image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
    entryFee: 'R$ 50,00',
  },
  {
    id: 'cs2-masters',
    game: 'Counter-Strike 2',
    name: 'CS2 Masters Cup',
    description: 'O maior torneio de CS2 do Brasil',
    prize: 'R$ 15.000',
    participants: 64,
    maxParticipants: 64,
    startDate: '2026-01-30',
    status: 'em_andamento',
    image: '/images/cs2/thumbbig-1183755.webp',
    entryFee: 'R$ 75,00',
  },
  {
    id: 'lol-weekly',
    game: 'League of Legends',
    name: 'Liga Semanal LoL',
    description: 'Torneio semanal aberto para todos os elos',
    prize: 'R$ 2.000',
    participants: 256,
    maxParticipants: 256,
    startDate: '2026-02-03',
    status: 'inscricoes',
    image: '/images/lol/kaisa-lol-685@5@l-thumb.jpg',
    entryFee: 'R$ 15,00',
  },
]

const getStatusBadge = (status: string) => {
  switch (status) {
    case 'inscricoes':
      return <Badge variant="success">Inscrições Abertas</Badge>
    case 'em_andamento':
      return <Badge variant="warning">Em Andamento</Badge>
    case 'finalizado':
      return <Badge variant="info">Finalizado</Badge>
    default:
      return <Badge>Em breve</Badge>
  }
}

export default function LigasPage() {
  const [filter, setFilter] = useState<string>('all')

  const filteredLeagues = filter === 'all' 
    ? leagues 
    : leagues.filter(league => league.game.toLowerCase().includes(filter.toLowerCase()))

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />
      
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/20 via-slate-950 to-cyan-900/20" />
        <div className="absolute inset-0 bg-[url('/images/valorant/thumb-1920-354904.jpeg')] bg-cover bg-center opacity-10" />
        
        <div className="container mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="info" className="mb-4">Competições Ativas</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Ligas e{' '}
              <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                Torneios
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              Participe das melhores competições de e-sports e ganhe prêmios em dinheiro.
              Inscreva-se agora e mostre suas habilidades!
            </p>
          </div>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-6 py-12">
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {['all', 'valorant', 'league', 'counter'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                filter === f
                  ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white'
                  : 'bg-slate-800 text-gray-400 hover:text-white hover:bg-slate-700'
              }`}
            >
              {f === 'all' ? 'Todos' : f === 'league' ? 'League of Legends' : f === 'counter' ? 'Counter-Strike 2' : 'VALORANT'}
            </button>
          ))}
        </div>

        {/* Leagues Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredLeagues.map((league) => (
            <Card key={league.id} hover className="overflow-hidden">
              <div className="relative h-48">
                <Image
                  src={league.image}
                  alt={league.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                <div className="absolute top-4 left-4">
                  {getStatusBadge(league.status)}
                </div>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="text-sky-400 text-sm font-medium">{league.game}</p>
                  <h3 className="text-2xl font-bold text-white">{league.name}</h3>
                </div>
              </div>
              
              <div className="p-6">
                <p className="text-gray-400 mb-4">{league.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                    <p className="text-gray-500 text-xs mb-1">Premiação</p>
                    <p className="text-green-400 font-bold text-lg">{league.prize}</p>
                  </div>
                  <div className="bg-slate-800/50 rounded-lg p-3 text-center">
                    <p className="text-gray-500 text-xs mb-1">Participantes</p>
                    <p className="text-white font-bold text-lg">
                      {league.participants}/{league.maxParticipants}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-500 text-sm">Taxa de inscrição</p>
                    <p className="text-white font-medium">{league.entryFee}</p>
                  </div>
                  <Button 
                    variant={league.status === 'em_andamento' ? 'outline' : 'primary'}
                    disabled={league.status === 'em_andamento'}
                  >
                    {league.status === 'em_andamento' ? 'Ver Partidas' : 'Inscrever-se'}
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <section className="mt-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <p className="text-4xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent mb-2">
                50+
              </p>
              <p className="text-gray-400">Torneios realizados</p>
            </Card>
            <Card className="p-6 text-center">
              <p className="text-4xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent mb-2">
                R$ 250k
              </p>
              <p className="text-gray-400">Em prêmios distribuídos</p>
            </Card>
            <Card className="p-6 text-center">
              <p className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent mb-2">
                5.000+
              </p>
              <p className="text-gray-400">Participantes</p>
            </Card>
            <Card className="p-6 text-center">
              <p className="text-4xl font-bold bg-gradient-to-r from-orange-400 to-red-300 bg-clip-text text-transparent mb-2">
                3
              </p>
              <p className="text-gray-400">Jogos suportados</p>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section className="mt-20">
          <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-sky-900/20 to-cyan-900/20 border-sky-500/20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Quer criar sua própria liga?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Entre em contato conosco e crie torneios personalizados para sua comunidade,
              com prêmios, regras e formato do seu jeito.
            </p>
            <Link href="/faq">
              <Button size="lg">Saiba mais</Button>
            </Link>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  )
}
