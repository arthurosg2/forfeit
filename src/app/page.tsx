'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import dynamic from 'next/dynamic'
import Header from '@/components/Header'
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true })
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

// Ultra HD images (únicas) para os banners principais - apenas 3 imagens
const ULTRA_VALORANT = '/images/ultra hd/jinx-vi-arcane-5k-5120x2880-19980.jpg'
const ULTRA_LOL = '/images/ultra hd/dark-star-league-of-5120x2880-20209.jpg'
const ULTRA_CS2 = '/images/ultra hd/csgowallpaper_373514964365_1696530009_248077988619.jpg'

// Banner principal rotativo da home (3 imagens)
const heroImages = [ULTRA_VALORANT, ULTRA_LOL, ULTRA_CS2]

// Posição focal de cada imagem do hero
const heroImagePositions: Record<string, string> = {
  [ULTRA_VALORANT]: 'object-[center_40%]',
  [ULTRA_LOL]: 'object-center',
  [ULTRA_CS2]: 'object-center',
}

// Banners dos cards de jogos (usando apenas as 3 imagens principais, sem os banners gerais)
const gameImages = {
  valorant: [ULTRA_VALORANT, ULTRA_LOL, ULTRA_CS2],
  lol: [ULTRA_LOL, ULTRA_VALORANT, ULTRA_CS2],
  cs2: [ULTRA_CS2, ULTRA_VALORANT, ULTRA_LOL],
}

const stats = [
  { value: '50K+', label: 'Jogadores ativos', icon: '👥' },
  { value: 'R$ 2M+', label: 'Distribuídos em prêmios', icon: '💰' },
  { value: '500K+', label: 'Partidas jogadas', icon: '🎮' },
  { value: '99.9%', label: 'Uptime garantido', icon: '⚡' },
]

const features = [
  {
    icon: '🎯',
    title: 'Apostas por Partida',
    description: 'Aposte em suas próprias partidas ranqueadas. Ganhe por vitória, KDA, MVP e muito mais.',
    available: true,
  },
  {
    icon: '🏆',
    title: 'Ligas e Torneios',
    description: 'Participe de competições com premiações em dinheiro. Do iniciante ao profissional.',
    available: true,
  },
  {
    icon: '🔥',
    title: 'Missões Diárias',
    description: 'Complete desafios e ganhe XP, tokens e recompensas exclusivas todos os dias.',
    available: true,
  },
  {
    icon: '🎁',
    title: 'Recompensa por Login',
    description: 'Entre diariamente e resgate prêmios que aumentam a cada dia consecutivo.',
    coming: true,
  },
  {
    icon: '⭐',
    title: 'Passe de Batalha',
    description: 'Desbloqueie skins, tokens e prêmios exclusivos durante a temporada.',
    coming: true,
  },
  {
    icon: '🎱',
    title: 'Pool de Apostas',
    description: 'Entre em pools coletivos e divida os prêmios com outros jogadores.',
    coming: true,
  },
]

const howItWorks = [
  { step: '01', title: 'Crie sua conta', description: 'Cadastro rápido e gratuito em menos de 2 minutos' },
  { step: '02', title: 'Conecte seu jogo', description: 'Vincule Riot ID ou Steam de forma segura' },
  { step: '03', title: 'Faça uma aposta', description: 'Escolha valor e desafio para sua partida' },
  { step: '04', title: 'Jogue e ganhe', description: 'Complete o desafio e receba automaticamente' },
]

const testimonials = [
  {
    name: 'Lucas M.',
    game: 'VALORANT',
    rank: 'Immortal',
    text: 'Finalmente uma plataforma séria! Já saquei mais de R$ 2.000 em duas semanas jogando normalmente.',
    avatar: 'L',
  },
  {
    name: 'Ana P.',
    game: 'League of Legends',
    rank: 'Diamond',
    text: 'As missões diárias são viciantes! Ganho tokens extras só jogando o que já jogaria de qualquer jeito.',
    avatar: 'A',
  },
  {
    name: 'Gabriel S.',
    game: 'Counter-Strike 2',
    rank: 'Global Elite',
    text: 'O saque via PIX é instantâneo mesmo. Testei e caiu em menos de 1 minuto na minha conta.',
    avatar: 'G',
  },
]

export default function Home() {
  const [heroIndex, setHeroIndex] = useState(0)
  const [gameIndices, setGameIndices] = useState({ valorant: 0, lol: 0, cs2: 0 })

  useEffect(() => {
    const interval = setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % heroImages.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      setGameIndices((prev) => ({
        valorant: (prev.valorant + 1) % gameImages.valorant.length,
        lol: (prev.lol + 1) % gameImages.lol.length,
        cs2: (prev.cs2 + 1) % gameImages.cs2.length,
      }))
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  const games = [
    { title: "VALORANT", description: "Ranqueada", href: "/games/valorant", images: gameImages.valorant, currentIndex: gameIndices.valorant, isActive: true },
    { title: "League of Legends", description: "Ranked Solo/Duo", href: "/games/lol", images: gameImages.lol, currentIndex: gameIndices.lol, isActive: true },
    { title: "Counter-Strike 2", description: "Competitive", href: "/games/cs2", images: gameImages.cs2, currentIndex: gameIndices.cs2, isActive: true },
  ]

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        {heroImages.map((img, index) => (
          <div
            key={img}
            className={`absolute inset-0 transition-opacity duration-1000 ${index === heroIndex ? 'opacity-100' : 'opacity-0'}`}
          >
            <Image
              src={img}
              alt="Hero background"
              fill
              className={`object-cover ${heroImagePositions[img] ?? 'object-center'}`}
              priority={index === 0}
              sizes="100vw"
              quality={index === 0 ? 85 : 75}
            />
          </div>
        ))}
        
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/80 via-slate-950/50 to-slate-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/60 via-transparent to-slate-950/60" />
        
        <div className="relative z-10 container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto">
            <Badge variant="success" className="mb-6 text-sm px-4 py-1">🎮 Mais de 50.000 jogadores ativos</Badge>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 tracking-tight">
              Jogue{' '}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                valendo
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Transforme suas partidas ranqueadas em dinheiro de verdade. Simples, seguro e 100% legal.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link href="/auth/signup">
                <Button size="lg" className="text-lg px-10 py-4">
                  Começar grátis
                </Button>
              </Link>
              <Link href="/how-it-works">
                <Button variant="outline" size="lg" className="text-lg px-10 py-4 border-2">
                  Como funciona
                </Button>
              </Link>
            </div>

            <p className="text-gray-500 text-sm">
              ✓ Cadastro em 2 minutos &nbsp;&nbsp; ✓ Sem taxa de cadastro &nbsp;&nbsp; ✓ Saque instantâneo
            </p>
          </div>

          <div className="flex justify-center gap-2 mt-12">
            {heroImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setHeroIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${index === heroIndex ? 'bg-sky-400 w-8' : 'bg-white/30 hover:bg-white/50'}`}
              />
            ))}
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-white/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-slate-900/50 border-y border-slate-800">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <span className="text-3xl mb-2 block">{stat.icon}</span>
                <p className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">{stat.value}</p>
                <p className="text-gray-400 text-sm mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section - Tipspace Style */}
      <section className="py-20 bg-slate-950 relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-0 w-96 h-96 bg-sky-600/20 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-black text-white uppercase tracking-wide">
              Se liga nos benefícios de jogar na{' '}
              <span className="bg-gradient-to-r from-sky-400 to-cyan-400 bg-clip-text text-transparent">ForFeit</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
            {/* Benefit Card 1 - Bônus */}
            <div className="group relative">
              <div className="relative bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-6 h-[340px] flex flex-col justify-between overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 cursor-pointer shadow-2xl shadow-sky-500/20 hover:shadow-sky-500/40">
                {/* Decorative circle */}
                <div className="absolute -bottom-20 -left-20 w-64 h-64 border-[3px] border-white/20 rounded-full" />
                <div className="absolute -bottom-10 -left-10 w-44 h-44 border-[3px] border-white/10 rounded-full" />
                
                <div className="relative z-10">
                  <p className="text-white/90 font-bold text-base uppercase tracking-wide mb-1">Ganhe até</p>
                  <p className="text-white font-black text-6xl md:text-7xl leading-none">100%</p>
                  <p className="text-white/90 font-bold text-xl uppercase tracking-wide">de</p>
                  <p className="text-white font-black text-4xl md:text-5xl uppercase tracking-tight">Bônus</p>
                </div>
                
                <div className="relative z-10">
                  <p className="text-white/80 text-sm font-medium">
                    No seu primeiro depósito acima de R$ 50,00
                  </p>
                </div>
              </div>
            </div>

            {/* Benefit Card 2 - Tiers */}
            <div className="group relative">
              <div className="relative bg-gradient-to-b from-sky-500 via-blue-600 to-slate-900 rounded-3xl p-6 h-[340px] flex flex-col justify-between overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 cursor-pointer shadow-2xl shadow-sky-500/20 hover:shadow-sky-500/40">
                <div className="relative z-10 text-center">
                  <p className="text-white font-black text-3xl md:text-4xl uppercase tracking-tight">Tiers</p>
                  <p className="text-white font-black text-4xl md:text-5xl uppercase tracking-tight">ForFeit</p>
                </div>
                
                {/* Mountain/Tier Icon */}
                <div className="relative z-10 flex justify-center my-4">
                  <div className="relative">
                    <svg className="w-32 h-24" viewBox="0 0 120 80" fill="none">
                      {/* Background mountains */}
                      <polygon points="0,80 30,30 60,80" fill="rgba(255,255,255,0.1)" />
                      <polygon points="40,80 70,25 100,80" fill="rgba(255,255,255,0.15)" />
                      {/* Main mountain */}
                      <polygon points="20,80 60,15 100,80" fill="rgba(255,255,255,0.25)" />
                      {/* Snow cap */}
                      <polygon points="50,35 60,15 70,35 60,40" fill="white" />
                      {/* Stars */}
                      <circle cx="35" cy="35" r="3" fill="white" />
                      <circle cx="85" cy="30" r="2" fill="white" />
                      <circle cx="60" cy="50" r="2.5" fill="white" />
                    </svg>
                  </div>
                </div>
                
                <div className="relative z-10 text-center bg-slate-900/80 rounded-2xl p-4">
                  <p className="text-white/90 text-sm font-semibold">
                    Obtenha novos recursos fazendo apostas!
                  </p>
                </div>
              </div>
            </div>

            {/* Benefit Card 3 - Skillbased */}
            <div className="group relative">
              <div className="relative bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-6 h-[340px] flex flex-col justify-between overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 cursor-pointer shadow-2xl shadow-sky-500/20 hover:shadow-sky-500/40">
                {/* Black curved shape */}
                <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-950 rounded-l-[100px]" />
                
                <div className="relative z-10">
                  <p className="text-white/90 font-bold text-base uppercase tracking-wide">Plataforma</p>
                  <p className="text-white font-black text-5xl md:text-6xl leading-none">100%</p>
                  <p className="text-white font-black text-2xl md:text-3xl uppercase tracking-tight">Skillbased</p>
                </div>
                
                <div className="relative z-10 bg-sky-400/30 backdrop-blur-sm rounded-2xl p-4 mt-auto">
                  <p className="text-white font-semibold text-sm">
                    Não é sorte, é sua habilidade
                  </p>
                </div>
              </div>
            </div>

            {/* Benefit Card 4 - Referral */}
            <div className="group relative">
              <div className="relative bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-6 h-[340px] flex flex-col justify-between overflow-hidden transition-all duration-500 hover:scale-[1.02] hover:-translate-y-2 cursor-pointer shadow-2xl shadow-sky-500/20 hover:shadow-sky-500/40">
                {/* Users/Group illustration - positioned at bottom right */}
                <div className="absolute bottom-0 right-0 opacity-20">
                  <svg className="w-32 h-32" viewBox="0 0 100 100" fill="none">
                    <circle cx="50" cy="30" r="18" fill="white" />
                    <path d="M20 85 C20 60, 80 60, 80 85" fill="white" />
                    <circle cx="20" cy="40" r="12" fill="white" />
                    <circle cx="80" cy="40" r="12" fill="white" />
                  </svg>
                </div>

                {/* Top section with icon */}
                <div className="relative z-10 flex justify-between items-start">
                  <div className="flex items-center gap-2">
                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-6 h-6 rounded-full bg-white/30 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">+</span>
                    </div>
                    <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center">
                      <span className="text-white text-[10px] font-bold">+</span>
                    </div>
                  </div>
                </div>
                
                {/* Main text */}
                <div className="relative z-10">
                  <p className="text-white font-black text-3xl md:text-4xl uppercase leading-none tracking-tight">
                    Ganhe por<br />cada amigo<br />indicado
                  </p>
                </div>

                {/* Bottom decoration */}
                <div className="relative z-10 flex items-center gap-2">
                  <div className="flex -space-x-1">
                    <div className="w-7 h-7 rounded-full bg-white/30 border-2 border-sky-500 flex items-center justify-center text-white text-xs font-bold">+1</div>
                    <div className="w-7 h-7 rounded-full bg-white/40 border-2 border-sky-500 flex items-center justify-center text-white text-xs font-bold">+2</div>
                    <div className="w-7 h-7 rounded-full bg-white/50 border-2 border-sky-500 flex items-center justify-center text-white text-xs font-bold">+3</div>
                  </div>
                  <span className="text-white/90 text-xs font-semibold">= mais bônus!</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-6 py-16">
        {/* Games Section */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Escolha seu{' '}
              <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">jogo</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Conecte sua conta e comece a jogar valendo em minutos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {games.map((game, index) => (
              <Link key={index} href={game.href}>
                <Card hover className="h-full overflow-hidden group">
                  <div className="relative h-56 overflow-hidden">
                    {game.images.map((img, imgIndex) => (
                      <div key={img} className={`absolute inset-0 transition-opacity duration-700 ${imgIndex === game.currentIndex ? 'opacity-100' : 'opacity-0'}`}>
                        <Image src={img} alt={game.title} fill className="object-cover group-hover:scale-110 transition-transform duration-500" sizes="(max-width: 768px) 100vw, 33vw" quality={85} />
                      </div>
                    ))}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <Badge variant="success">Ativo</Badge>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-white mb-1">{game.title}</h3>
                    <p className="text-gray-400 text-sm mb-3">{game.description}</p>
                    <span className="text-sky-400 text-sm font-medium group-hover:text-sky-300">Jogar agora →</span>
                  </div>
                </Card>
              </Link>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link href="/games">
              <Button variant="outline">Ver todos os jogos</Button>
            </Link>
          </div>
        </section>

        {/* How It Works */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Como <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">funciona</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Em apenas 4 passos você está pronto para jogar valendo
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 container-responsive">
            {howItWorks.map((item, index) => (
              <div key={index} className="relative">
                <Card hover className="p-6 text-center h-full">
                  <div className="w-14 h-14 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white text-xl font-bold shadow-lg shadow-sky-500/30">
                    {item.step}
                  </div>
                  <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm">{item.description}</p>
                </Card>
                {index < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-slate-700">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link href="/how-it-works">
              <Button size="lg">Ver tutorial completo</Button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Recursos <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">incríveis</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Tudo que você precisa para maximizar sua experiência e seus ganhos
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 container-responsive">
            {features.map((feature, index) => (
              <Card key={index} hover className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{feature.icon}</div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-white">{feature.title}</h3>
                      {feature.coming && <Badge variant="warning" className="text-xs">Em breve</Badge>}
                    </div>
                    <p className="text-gray-400 text-sm">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              O que dizem nossos <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">jogadores</span>
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Milhares de jogadores já estão ganhando com a ForFeit
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 container-responsive">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="text-white font-medium">{testimonial.name}</p>
                    <p className="text-gray-400 text-sm">{testimonial.game} • {testimonial.rank}</p>
                  </div>
                </div>
                <p className="text-gray-300 text-sm leading-relaxed">"{testimonial.text}"</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400">★</span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* About Section */}
        <section className="mb-24">
          <div className="grid md:grid-cols-2 gap-12 items-center container-responsive">
            <div>
              <Badge variant="info" className="mb-4">Quem somos</Badge>
              <h2 className="text-4xl font-bold text-white mb-6">
                A plataforma que <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">revoluciona</span> os e-sports
              </h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                A ForFeit nasceu da paixão por jogos e da vontade de criar uma experiência única para jogadores competitivos. Somos uma empresa 100% brasileira, focada em oferecer uma plataforma segura, legal e divertida.
              </p>
              <p className="text-gray-400 mb-6 leading-relaxed">
                Nossa missão é transformar a forma como você joga, adicionando emoção e recompensas reais às suas partidas favoritas.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2 text-gray-300">
                  <span className="text-green-400">✓</span> 100% Legal no Brasil
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <span className="text-green-400">✓</span> Empresa registrada
                </div>
                <div className="flex items-center gap-2 text-gray-300">
                  <span className="text-green-400">✓</span> Suporte 24/7
                </div>
              </div>
              <div className="mt-8">
                <Link href="/about">
                  <Button variant="outline">Saiba mais sobre nós</Button>
                </Link>
              </div>
            </div>
            <div className="relative">
              <Card className="p-8 bg-gradient-to-br from-sky-900/20 to-cyan-900/20 border-sky-500/20">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-sky-500/20 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">🔒</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">Segurança total</p>
                      <p className="text-gray-400 text-sm">Dados criptografados e protegidos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">⚡</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">Saques instantâneos</p>
                      <p className="text-gray-400 text-sm">Via PIX em segundos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                      <span className="text-2xl">🎮</span>
                    </div>
                    <div>
                      <p className="text-white font-medium">APIs oficiais</p>
                      <p className="text-gray-400 text-sm">Integração segura com os jogos</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="relative overflow-hidden rounded-3xl">
          <div className="absolute inset-0">
            <Image src={ULTRA_CS2} alt="CTA Background" fill className="object-cover" sizes="100vw" loading="lazy" quality={80} />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/95 via-slate-950/85 to-slate-950/95" />
          </div>
          
          <div className="relative z-10 py-20 px-8 text-center">
            <Badge variant="success" className="mb-4">🎁 Bônus de boas-vindas</Badge>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Pronto para começar a <span className="text-cyan-400">ganhar</span>?
            </h2>
            <p className="text-gray-300 mb-8 max-w-xl mx-auto text-lg">
              Crie sua conta agora e receba R$ 10,00 de bônus para sua primeira aposta
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button size="lg" className="text-lg px-10">
                  Criar conta grátis
                </Button>
              </Link>
              <Link href="/faq">
                <Button variant="outline" size="lg" className="text-lg px-10">
                  Tire suas dúvidas
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
