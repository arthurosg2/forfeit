'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'

const gameImages = {
  valorant: [
    '/images/valorant/thumbbig-1370812.webp',
    '/images/valorant/thumb-1920-354904.jpeg',
    '/images/valorant/thumbbig-1321613.webp',
    '/images/valorant/thumbbig-1306361.webp',
  ],
  lol: [
    '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
    '/images/lol/kaisa-lol-685@5@l-thumb.jpg',
    '/images/lol/ahri-lol-spirit-blossom-681@5@l-thumb.jpg',
    '/images/lol/viego-lol-684@5@l-thumb.jpg',
  ],
  cs2: [
    '/images/cs2/thumbbig-1183755.webp',
    '/images/cs2/thumbbig-1152282.webp',
    '/images/cs2/ct.webp',
    '/images/cs2/thumbbig-825902.webp',
  ],
}

export default function GamesPage() {
  const [gameIndices, setGameIndices] = useState({
    valorant: 0,
    lol: 0,
    cs2: 0,
    aram: 0,
    tft: 0,
  })

  useEffect(() => {
    const interval = setInterval(() => {
      setGameIndices((prev) => ({
        valorant: (prev.valorant + 1) % gameImages.valorant.length,
        lol: (prev.lol + 1) % gameImages.lol.length,
        cs2: (prev.cs2 + 1) % gameImages.cs2.length,
        aram: (prev.aram + 1) % gameImages.lol.length,
        tft: (prev.tft + 1) % gameImages.lol.length,
      }))
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  const games = [
    {
      title: "VALORANT",
      description: "Ranqueada",
      href: "/games/valorant",
      images: gameImages.valorant,
      currentIndex: gameIndices.valorant,
      isActive: true
    },
    {
      title: "League of Legends",
      description: "Rankeada solo/duo",
      href: "/games/lol",
      images: gameImages.lol,
      currentIndex: gameIndices.lol,
      isActive: true
    },
    {
      title: "Counter-Strike 2",
      description: "Competitivo",
      href: "/games/cs2",
      images: gameImages.cs2,
      currentIndex: gameIndices.cs2,
      isActive: true
    },
    {
      title: "ARAM",
      description: "Modo rápido",
      href: "/games/aram",
      images: gameImages.lol,
      currentIndex: gameIndices.aram,
      isActive: false
    },
    {
      title: "Teamfight Tactics",
      description: "Auto Chess",
      href: "/games/tft",
      images: gameImages.lol,
      currentIndex: gameIndices.tft,
      isActive: false
    }
  ]

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-64 md:h-80 overflow-hidden">
        <Image
          src="/images/valorant/thumbbig-1281981.webp"
          alt="Games Banner"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-950/40 to-slate-950" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              Escolha seu{' '}
              <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                jogo
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto px-4">
              Conecte sua conta e comece a jogar valendo dinheiro de verdade
            </p>
          </div>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-6 py-12">
        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 container-responsive mb-20">
          {games.map((game, index) => (
            <Link key={index} href={game.href}>
              <Card hover className="h-full overflow-hidden group">
                {/* Image Container */}
                <div className="relative h-56 overflow-hidden">
                  {game.images.map((img, imgIndex) => (
                    <div
                      key={img}
                      className={`absolute inset-0 transition-opacity duration-700 ${
                        imgIndex === game.currentIndex ? 'opacity-100' : 'opacity-0'
                      }`}
                    >
                      <Image
                        src={img}
                        alt={game.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  ))}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent" />
                  
                  {/* Badge */}
                  <div className="absolute top-4 right-4">
                    {game.isActive ? (
                      <Badge variant="success">Ativo</Badge>
                    ) : (
                      <Badge variant="default">Em breve</Badge>
                    )}
                  </div>

                  {/* Image indicators */}
                  <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                    {game.images.map((_, imgIndex) => (
                      <div
                        key={imgIndex}
                        className={`w-1.5 h-1.5 rounded-full transition-all ${
                          imgIndex === game.currentIndex ? 'bg-white w-4' : 'bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{game.title}</h3>
                  <p className="text-gray-400 mb-4">{game.description}</p>
                  <span className="inline-flex items-center text-sky-400 font-medium group-hover:text-sky-300 transition-colors">
                    Jogar agora
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </span>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* How it works section */}
        <section className="mt-12">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Como{' '}
            <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
              funciona
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card hover className="p-8 text-center relative overflow-hidden group">
              <div className="absolute -top-4 -right-4 text-8xl font-black text-sky-500/10 group-hover:text-sky-500/20 transition-colors">
                01
              </div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg shadow-sky-500/30">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Conecte sua conta</h3>
                <p className="text-gray-400">Vincule sua conta do jogo de forma segura e rápida</p>
              </div>
            </Card>

            <Card hover className="p-8 text-center relative overflow-hidden group">
              <div className="absolute -top-4 -right-4 text-8xl font-black text-cyan-500/10 group-hover:text-cyan-500/20 transition-colors">
                02
              </div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg shadow-cyan-500/30">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Faça sua aposta</h3>
                <p className="text-gray-400">Escolha o valor e o desafio que quer completar</p>
              </div>
            </Card>

            <Card hover className="p-8 text-center relative overflow-hidden group">
              <div className="absolute -top-4 -right-4 text-8xl font-black text-emerald-500/10 group-hover:text-emerald-500/20 transition-colors">
                03
              </div>
              <div className="relative z-10">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl mx-auto mb-6 flex items-center justify-center shadow-lg shadow-emerald-500/30">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">Jogue e ganhe</h3>
                <p className="text-gray-400">Complete o desafio e receba seu dinheiro na hora</p>
              </div>
            </Card>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
