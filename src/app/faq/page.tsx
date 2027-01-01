'use client'

import { useState } from 'react'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import Card from '@/components/ui/Card'

interface FAQItem {
  question: string
  answer: string
}

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const faqs: FAQItem[] = [
    {
      question: "Como funciona a plataforma ForFeit?",
      answer: "A ForFeit é uma plataforma onde você pode jogar seus jogos favoritos como VALORANT, League of Legends e CS2 valendo dinheiro de verdade. Você conecta sua conta do jogo, faz um depósito e pode começar a competir em partidas valendo recompensas."
    },
    {
      question: "Quais jogos são suportados?",
      answer: "Atualmente suportamos VALORANT, League of Legends (Ranqueada solo/duo) e Counter-Strike 2. Estamos trabalhando para adicionar mais jogos como ARAM e Teamfight Tactics em breve."
    },
    {
      question: "Como faço para depositar dinheiro?",
      answer: "Você pode fazer depósitos através de PIX, cartão de crédito ou outras formas de pagamento disponíveis. Basta acessar a seção de Depósito no seu dashboard e seguir as instruções."
    },
    {
      question: "Como funciona o saque?",
      answer: "Após acumular ganhos, você pode solicitar um saque através da seção de Saque. O valor será transferido para sua conta bancária ou PIX em até 24 horas úteis."
    },
    {
      question: "A plataforma é segura?",
      answer: "Sim! Utilizamos criptografia de ponta e seguimos todas as normas de segurança para proteger seus dados e seu dinheiro. Todas as transações são monitoradas e protegidas."
    },
    {
      question: "Qual a idade mínima para jogar?",
      answer: "Você precisa ter pelo menos 18 anos para utilizar a plataforma ForFeit. É necessário verificar sua identidade para garantir que você atende aos requisitos de idade."
    },
    {
      question: "Como funciona o sistema de ligas?",
      answer: "As ligas são competições organizadas onde você compete contra outros jogadores por um período de tempo. Ao final, os melhores colocados recebem prêmios em dinheiro baseados na sua posição no ranking."
    },
    {
      question: "Posso jogar em equipe?",
      answer: "Atualmente focamos em partidas individuais ranqueadas, mas estamos desenvolvendo funcionalidades para competições em equipe que serão lançadas em breve."
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col">
      <Header />
      
      <main className="flex-1 container mx-auto px-6 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Perguntas <span className="bg-gradient-to-r from-sky-400 to-cyan-300 bg-clip-text text-transparent">Frequentes</span>
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Encontre respostas para as dúvidas mais comuns sobre a plataforma ForFeit
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-4">
          {faqs.map((faq, index) => (
            <Card key={index} className="overflow-hidden">
              <button
                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-slate-800/30 transition-colors"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-white font-medium pr-4">{faq.question}</span>
                <svg 
                  className={`w-5 h-5 text-sky-400 transition-transform duration-200 flex-shrink-0 ${openIndex === index ? 'rotate-180' : ''}`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-gray-400">{faq.answer}</p>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <Card className="p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-bold text-white mb-4">Ainda tem dúvidas?</h2>
            <p className="text-gray-400 mb-6">
              Nossa equipe de suporte está pronta para ajudar você
            </p>
            <a 
              href="mailto:suporte@forfeit.com" 
              className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-sky-500 to-blue-600 text-white font-semibold rounded-lg hover:from-sky-400 hover:to-blue-500 transition-all"
            >
              Entrar em contato
            </a>
          </Card>
        </div>
      </main>

      <Footer />
    </div>
  )
}
