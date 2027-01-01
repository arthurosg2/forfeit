'use client'

import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

const steps = [
  {
    number: '01',
    title: 'Crie sua conta',
    description: 'Faça seu cadastro gratuito em menos de 2 minutos. Você só precisa de um email válido e criar uma senha segura.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
      </svg>
    ),
    color: 'from-sky-500 to-blue-600',
  },
  {
    number: '02',
    title: 'Conecte seu jogo',
    description: 'Vincule sua conta Riot Games (Valorant/LoL) ou Steam (CS2). Usamos APIs oficiais para garantir segurança.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
      </svg>
    ),
    color: 'from-purple-500 to-pink-600',
  },
  {
    number: '03',
    title: 'Faça um depósito',
    description: 'Adicione fundos à sua conta via PIX (instantâneo) ou cartão de crédito. Depósito mínimo de R$ 10,00.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'from-green-500 to-emerald-600',
  },
  {
    number: '04',
    title: 'Escolha seu desafio',
    description: 'Selecione o valor da aposta e o tipo de desafio: vencer partida, KDA positivo, MVP e muito mais.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    color: 'from-orange-500 to-red-600',
  },
  {
    number: '05',
    title: 'Jogue e ganhe',
    description: 'Inicie sua partida normalmente. Nosso sistema detecta automaticamente o resultado e credita seus ganhos.',
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    color: 'from-cyan-500 to-blue-600',
  },
]

const features = [
  {
    title: 'Resultados automáticos',
    description: 'Usamos APIs oficiais dos jogos para detectar resultados automaticamente. Sem necessidade de enviar prints ou comprovantes.',
    icon: '⚡',
  },
  {
    title: 'Saques instantâneos',
    description: 'Ganhou? Saque via PIX em segundos. Sem taxas escondidas ou burocracia.',
    icon: '💸',
  },
  {
    title: 'Anti-fraude avançado',
    description: 'Sistema inteligente que detecta comportamento suspeito e garante fair play.',
    icon: '🛡️',
  },
  {
    title: '100% legal',
    description: 'Operamos dentro das leis brasileiras de jogos de habilidade. Sua segurança jurídica garantida.',
    icon: '⚖️',
  },
]

const games = [
  { name: 'VALORANT', image: '/images/valorant/thumbbig-1370812.webp', modes: ['Competitive', 'Unrated'] },
  { name: 'League of Legends', image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg', modes: ['Ranked Solo/Duo', 'Ranked Flex'] },
  { name: 'Counter-Strike 2', image: '/images/cs2/thumbbig-1183755.webp', modes: ['Competitive', 'Premier'] },
]

export default function HowItWorksPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />
      
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/20 via-slate-950 to-purple-900/20" />
        
        <div className="container mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="info" className="mb-4">Simples e Rápido</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Como{' '}
              <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">
                Funciona
              </span>
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              Transforme suas partidas em oportunidades de ganhar dinheiro real.
              É simples, seguro e 100% legal.
            </p>
            <Link href="/auth/signup">
              <Button size="lg">Começar agora</Button>
            </Link>
          </div>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-6 py-12">
        {/* Steps */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">
            Passo a passo
          </h2>
          
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-500 via-purple-500 to-green-500 -translate-x-1/2" />
            
            <div className="space-y-12 lg:space-y-0">
              {steps.map((step, index) => (
                <div 
                  key={step.number} 
                  className={`lg:flex items-center gap-8 ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'lg:text-right' : 'lg:text-left'}`}>
                    <Card hover className="p-6 inline-block w-full lg:max-w-md">
                      <div className={`flex items-center gap-4 mb-4 ${index % 2 === 0 ? 'lg:flex-row-reverse' : ''}`}>
                        <div className={`w-14 h-14 bg-gradient-to-br ${step.color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                          {step.icon}
                        </div>
                        <div className={index % 2 === 0 ? 'lg:text-right' : ''}>
                          <p className="text-sky-400 text-sm font-medium">Passo {step.number}</p>
                          <h3 className="text-xl font-bold text-white">{step.title}</h3>
                        </div>
                      </div>
                      <p className="text-gray-400">{step.description}</p>
                    </Card>
                  </div>
                  
                  {/* Center dot */}
                  <div className="hidden lg:flex w-12 h-12 bg-slate-800 border-4 border-slate-950 rounded-full items-center justify-center z-10">
                    <span className={`w-4 h-4 bg-gradient-to-br ${step.color} rounded-full`} />
                  </div>
                  
                  <div className="flex-1" />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            Por que escolher a ForFeit?
          </h2>
          <p className="text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Somos a plataforma mais segura e confiável para apostas em jogos de habilidade no Brasil
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {features.map((feature) => (
              <Card key={feature.title} hover className="p-6">
                <div className="flex items-start gap-4">
                  <span className="text-4xl">{feature.icon}</span>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                    <p className="text-gray-400">{feature.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Supported Games */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-white text-center mb-4">
            Jogos suportados
          </h2>
          <p className="text-gray-400 text-center mb-12">
            Escolha seu jogo favorito e comece a jogar valendo
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {games.map((game) => (
              <Card key={game.name} hover className="overflow-hidden group">
                <div className="relative h-48">
                  <Image
                    src={game.image}
                    alt={game.name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                  <div className="absolute bottom-4 left-4">
                    <h3 className="text-2xl font-bold text-white">{game.name}</h3>
                  </div>
                </div>
                <div className="p-4">
                  <p className="text-gray-400 text-sm mb-2">Modos suportados:</p>
                  <div className="flex flex-wrap gap-2">
                    {game.modes.map((mode) => (
                      <Badge key={mode} variant="info">{mode}</Badge>
                    ))}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Video Section Placeholder */}
        <section className="mb-20">
          <Card className="p-8 md:p-12 bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <Badge variant="warning" className="mb-4">Tutorial</Badge>
                <h2 className="text-3xl font-bold text-white mb-4">
                  Veja como é fácil começar
                </h2>
                <p className="text-gray-400 mb-6">
                  Assista nosso vídeo tutorial e aprenda tudo sobre a plataforma em menos de 3 minutos.
                </p>
                <Button variant="outline">
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Assistir vídeo
                  </span>
                </Button>
              </div>
              <div className="relative aspect-video bg-slate-800 rounded-xl overflow-hidden flex items-center justify-center">
                <div className="w-20 h-20 bg-sky-500/20 rounded-full flex items-center justify-center">
                  <div className="w-14 h-14 bg-sky-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-sky-400 transition-colors">
                    <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </section>

        {/* FAQ Preview */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Dúvidas frequentes
            </h2>
            <p className="text-gray-400">
              Respostas rápidas para as perguntas mais comuns
            </p>
          </div>
          
          <div className="max-w-3xl mx-auto space-y-4">
            {[
              { q: 'É seguro conectar minha conta do jogo?', a: 'Sim! Usamos APIs oficiais e nunca pedimos sua senha. Seus dados estão seguros.' },
              { q: 'Como recebo meus ganhos?', a: 'Via PIX instantâneo. Após a verificação do resultado, o valor é creditado em segundos.' },
              { q: 'Qual o valor mínimo de aposta?', a: 'O valor mínimo é de R$ 5,00 por partida.' },
            ].map((faq, i) => (
              <Card key={i} className="p-6">
                <h4 className="text-white font-medium mb-2">{faq.q}</h4>
                <p className="text-gray-400 text-sm">{faq.a}</p>
              </Card>
            ))}
          </div>
          
          <div className="text-center mt-8">
            <Link href="/faq">
              <Button variant="outline">Ver todas as perguntas</Button>
            </Link>
          </div>
        </section>

        {/* CTA */}
        <section>
          <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-sky-900/30 to-cyan-900/30 border-sky-500/20">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Pronto para começar?
            </h2>
            <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
              Crie sua conta agora e receba R$ 10,00 de bônus para sua primeira aposta!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/signup">
                <Button size="lg">Criar conta grátis</Button>
              </Link>
              <Link href="/games">
                <Button size="lg" variant="outline">Ver jogos</Button>
              </Link>
            </div>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  )
}
