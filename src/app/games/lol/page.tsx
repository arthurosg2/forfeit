'use client'

import Footer from '@/components/Footer'
import GameAccountConnector from '@/components/GameAccountConnector'
import Header from '@/components/Header'
import Card from '@/components/ui/Card'
import Image from 'next/image'
import { useState } from 'react'
import BettingInterface from '../../../../example/BettingInterface'

export default function LeagueOfLegendsPage() {
  const [player, setPlayer] = useState<any>(null)
  const [activeTab, setActiveTab] = useState<'connect' | 'bet'>('connect')

  const handleAccountConnected = (connectedPlayer: any) => {
    setPlayer(connectedPlayer)
    setActiveTab('bet')
  }

  const handleBetPlaced = (bet: any) => {
    alert(`Aposta criada com sucesso! ID: ${bet.id}`)
  }

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />
      
      {/* Hero Banner */}
      <section className="relative h-72 md:h-96 overflow-hidden">
        <Image
          src="/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg"
          alt="League of Legends"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/70 via-slate-950/50 to-slate-950" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                League of Legends
              </span>
            </h1>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto px-4">
              Suas ranqueadas com mais emoção! Ganhe por partida e adicione adrenalina aos seus jogos
            </p>
          </div>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Tab Navigation */}
          <div className="flex justify-center mb-8">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-1.5 border border-slate-700">
              <button
                onClick={() => setActiveTab('connect')}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'connect'
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Conectar Conta
              </button>
              <button
                onClick={() => setActiveTab('bet')}
                disabled={!player}
                className={`px-6 py-3 rounded-lg font-medium transition-all ${
                  activeTab === 'bet'
                    ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg'
                    : 'text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed'
                }`}
              >
                Fazer Aposta
              </button>
            </div>
          </div>

          {/* Content */}
          {activeTab === 'connect' && (
            <GameAccountConnector
              gameId="league-of-legends"
              gameName="League of Legends"
              onAccountConnected={handleAccountConnected}
            />
          )}

          {activeTab === 'bet' && player && (
            <BettingInterface
              gameId="league-of-legends"
              gameName="League of Legends"
              player={player}
              onBetPlaced={handleBetPlaced}
            />
          )}

          {activeTab === 'bet' && !player && (
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-slate-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <p className="text-gray-400 mb-4">
                Você precisa conectar sua conta primeiro
              </p>
              <button
                onClick={() => setActiveTab('connect')}
                className="bg-gradient-to-r from-sky-500 to-blue-600 text-white px-6 py-2 rounded-lg hover:from-sky-400 hover:to-blue-500 transition-all"
              >
                Conectar Conta
              </button>
            </Card>
          )}
        </div>

        {/* Game Info */}
        <section className="mt-20">
          <h2 className="text-4xl font-bold text-white text-center mb-12">
            Como jogar{' '}
            <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
              valendo
            </span>
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card hover className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Conecte sua conta</h3>
              <p className="text-gray-400">Vincule sua conta Riot Games de forma segura</p>
            </Card>

            <Card hover className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-sky-500/20">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Escolha seu desafio</h3>
              <p className="text-gray-400">Selecione o valor e o desafio que quer completar</p>
            </Card>

            <Card hover className="p-8 text-center">
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Jogue e ganhe</h3>
              <p className="text-gray-400">Complete o desafio e receba seu dinheiro</p>
            </Card>
          </div>
        </section>

        {/* Supported Modes */}
        <section className="mt-20">
          <h2 className="text-3xl font-bold text-white text-center mb-8">
            Modos suportados
          </h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {['Ranked Solo/Duo', 'Ranked Flex', 'Normal Draft', 'ARAM'].map((mode) => (
              <Card key={mode} className="p-4 text-center">
                <p className="text-white font-medium">{mode}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Requirements */}
        <section className="mt-20">
          <Card className="p-6 max-w-4xl mx-auto bg-amber-900/10 border-amber-500/20">
            <h3 className="text-xl font-bold text-amber-400 mb-4 flex items-center gap-2">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              Requisitos para jogar
            </h3>
            <ul className="text-amber-300/80 space-y-2">
              <li>• Mínimo de 10 vitórias na Solo/Duo na season atual</li>
              <li>• Conta verificada e ativa</li>
              <li>• Maior de 18 anos</li>
              <li>• Documento brasileiro válido</li>
            </ul>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  )
}
