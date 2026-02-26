'use client'

import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/ui/Card'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'

const team = [
  { name: 'CEO & Fundador', role: 'Liderança', description: 'Apaixonado por games e tecnologia', icon: '👨‍💼' },
  { name: 'CTO', role: 'Tecnologia', description: 'Especialista em desenvolvimento de plataformas', icon: '👨‍💻' },
  { name: 'Head de Produto', role: 'Produto', description: 'Focado na experiência do usuário', icon: '🎯' },
  { name: 'Head de Operações', role: 'Operações', description: 'Garantindo qualidade e segurança', icon: '⚙️' },
]

const values = [
  { icon: '🎮', title: 'Paixão por Games', description: 'Somos gamers criando para gamers. Entendemos o que você precisa.' },
  { icon: '🔒', title: 'Segurança Primeiro', description: 'Seus dados e dinheiro estão sempre protegidos com a melhor tecnologia.' },
  { icon: '⚖️', title: 'Jogo Justo', description: 'Transparência total em todas as operações. Sem truques ou pegadinhas.' },
  { icon: '🚀', title: 'Inovação Constante', description: 'Sempre trazendo novos recursos e melhorias para a plataforma.' },
]

const timeline = [
  { year: '2023', title: 'Início da Jornada', description: 'Ideia nasce entre amigos apaixonados por e-sports' },
  { year: '2024', title: 'Desenvolvimento', description: 'Construção da plataforma e testes com beta testers' },
  { year: '2025', title: 'Lançamento', description: 'Plataforma aberta ao público com 3 jogos suportados' },
  { year: '2026', title: 'Expansão', description: 'Novos jogos, recursos e parcerias estratégicas' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col">
      <Header />

      {/* Hero */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/30 via-slate-950 to-cyan-900/30" />
        
        <div className="container mx-auto px-6 relative">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="info" className="mb-4">Sobre nós</Badge>
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
              Transformando a forma como você{' '}
              <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">joga</span>
            </h1>
            <p className="text-xl text-gray-400">
              Somos uma empresa brasileira criada por gamers, para gamers. Nossa missão é tornar suas partidas mais emocionantes e recompensadoras.
            </p>
          </div>
        </div>
      </section>

      <main className="flex-1 container mx-auto px-6 py-12">
        {/* Nossa História */}
        <section className="mb-24">
          <div className="grid md:grid-cols-2 gap-12 items-center container-responsive">
            <div>
              <h2 className="text-3xl font-bold text-white mb-6">Nossa História</h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                A ForFeit nasceu em 2023, quando um grupo de amigos percebeu uma oportunidade: criar uma plataforma que permitisse aos jogadores transformar suas habilidades em recompensas reais.
              </p>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Após meses de desenvolvimento e testes rigorosos, lançamos nossa plataforma com o objetivo de oferecer a melhor experiência possível para jogadores competitivos de todo o Brasil.
              </p>
              <p className="text-gray-400 leading-relaxed">
                Hoje, somos uma comunidade de mais de 50.000 jogadores ativos, com milhões de reais distribuídos em prêmios e uma plataforma que continua crescendo e evoluindo.
              </p>
            </div>
            <div className="relative">
              <Card className="p-8 bg-gradient-to-br from-slate-800/50 to-slate-900/50">
                <div className="space-y-6">
                  {timeline.map((item, index) => (
                    <div key={index} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 bg-sky-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                          {item.year.slice(2)}
                        </div>
                        {index < timeline.length - 1 && <div className="w-0.5 h-full bg-slate-700 mt-2" />}
                      </div>
                      <div className="pb-6">
                        <p className="text-sky-400 text-sm font-medium">{item.year}</p>
                        <p className="text-white font-bold">{item.title}</p>
                        <p className="text-gray-400 text-sm">{item.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </section>

        {/* Nossos Valores */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Nossos Valores</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Os princípios que guiam tudo o que fazemos
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 container-responsive">
            {values.map((value, index) => (
              <Card key={index} hover className="p-6 text-center">
                <span className="text-4xl mb-4 block">{value.icon}</span>
                <h3 className="text-lg font-bold text-white mb-2">{value.title}</h3>
                <p className="text-gray-400 text-sm">{value.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Equipe */}
        <section className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">Nossa Equipe</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              Profissionais dedicados a criar a melhor experiência para você
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 container-responsive">
            {team.map((member, index) => (
              <Card key={index} className="p-6 text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-sky-500 to-cyan-500 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl">
                  {member.icon}
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{member.name}</h3>
                <Badge variant="info" className="mb-2">{member.role}</Badge>
                <p className="text-gray-400 text-sm">{member.description}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Números */}
        <section className="mb-24">
          <Card className="p-8 md:p-12 bg-gradient-to-br from-sky-900/20 to-cyan-900/20 border-sky-500/20">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-bold text-white mb-4">ForFeit em números</h2>
              <p className="text-gray-400">Resultados que nos orgulham</p>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">50K+</p>
                <p className="text-gray-400 mt-2">Jogadores ativos</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-green-400 to-emerald-300 bg-clip-text text-transparent">R$ 2M+</p>
                <p className="text-gray-400 mt-2">Prêmios distribuídos</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-purple-400 to-pink-300 bg-clip-text text-transparent">500K+</p>
                <p className="text-gray-400 mt-2">Partidas jogadas</p>
              </div>
              <div className="text-center">
                <p className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-orange-400 to-yellow-300 bg-clip-text text-transparent">3</p>
                <p className="text-gray-400 mt-2">Jogos suportados</p>
              </div>
            </div>
          </Card>
        </section>

        {/* Contato */}
        <section className="mb-24">
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="p-6">
              <h3 className="text-xl font-bold text-white mb-4">📧 Email</h3>
              <p className="text-gray-400 mb-2">Para dúvidas gerais:</p>
              <a href="mailto:contato@forfeit.gg" className="text-sky-400 hover:text-sky-300">contato@forfeit.gg</a>
              <p className="text-gray-400 mt-4 mb-2">Para parcerias:</p>
              <a href="mailto:parcerias@forfeit.gg" className="text-sky-400 hover:text-sky-300">parcerias@forfeit.gg</a>
            </Card>
            <Card className="p-6">
              <h3 className="text-xl font-bold text-white mb-4">💬 Redes Sociais</h3>
              <p className="text-gray-400 mb-4">Siga-nos para novidades e promoções:</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-700 transition-colors">
                  𝕏
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-700 transition-colors">
                  📸
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-700 transition-colors">
                  💬
                </a>
                <a href="#" className="w-10 h-10 bg-slate-800 rounded-lg flex items-center justify-center text-gray-400 hover:text-white hover:bg-slate-700 transition-colors">
                  🎮
                </a>
              </div>
            </Card>
          </div>
        </section>

        {/* CTA */}
        <section>
          <Card className="p-8 md:p-12 text-center bg-gradient-to-br from-slate-800/50 to-slate-900/50">
            <h2 className="text-3xl font-bold text-white mb-4">Faça parte da nossa comunidade</h2>
            <p className="text-gray-400 mb-8 max-w-xl mx-auto">
              Junte-se a milhares de jogadores que já estão transformando suas partidas em oportunidades.
            </p>
            <Link href="/auth/signup">
              <Button size="lg">Criar conta grátis</Button>
            </Link>
          </Card>
        </section>
      </main>

      <Footer />
    </div>
  )
}
