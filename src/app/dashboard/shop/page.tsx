'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'
import OverlayPage from '@/components/OverlayPage'
import { demoAnnouncements } from '@/lib/demoAnnouncements'
import { useSession } from '../SessionProvider'

// Mock data
const giftCards = [
  {
    id: '1',
    name: 'Gift Card R$ 50',
    value: 50.00,
    bonus: 5.00,
    image: '/images/valorant/thumbbig-1370812.webp',
    popular: true,
  },
  {
    id: '2',
    name: 'Gift Card R$ 100',
    value: 100.00,
    bonus: 15.00,
    image: '/images/lol/jinx-lol-arcane-765@5@l-thumb.jpg',
    popular: false,
  },
  {
    id: '3',
    name: 'Gift Card R$ 200',
    value: 200.00,
    bonus: 40.00,
    image: '/images/cs2/thumbbig-1183755.webp',
    popular: false,
  },
  {
    id: '4',
    name: 'Gift Card R$ 500',
    value: 500.00,
    bonus: 125.00,
    image: '/images/valorant/thumb-1920-354904.jpeg',
    popular: true,
  },
  {
    id: '5',
    name: 'Gift Card R$ 1.000',
    value: 1000.00,
    bonus: 300.00,
    image: '/images/lol/kaisa-lol-685@5@l-thumb.jpg',
    popular: false,
  },
]

const categories = [
  { id: 'all', name: 'Todos', icon: '🎁' },
  { id: 'popular', name: 'Populares', icon: '🔥' },
  { id: 'premium', name: 'Premium', icon: '⭐' },
]

export default function ShopPage() {
  const session = useSession()
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedCard, setSelectedCard] = useState<string | null>(null)

  const filteredCards = giftCards.filter((card) => {
    if (selectedCategory === 'popular') return card.popular
    if (selectedCategory === 'premium') return card.value >= 200
    return true
  })

  const handlePurchase = (cardId: string) => {
    setSelectedCard(cardId)
    // Simular compra
    setTimeout(() => {
      alert('Redirecionando para o pagamento...')
      setSelectedCard(null)
    }, 500)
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
        />        
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col">
        <main className="flex-1 px-4 py-4 sm:px-6 sm:py-6 relative">
          <OverlayPage />
          <div className="container-responsive">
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

            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">Loja de Gift Cards</h1>
              <p className="text-gray-400">
                Compre gift cards e ganhe bônus exclusivos. Use seus gift cards para fazer apostas e participar de torneios.
              </p>
            </div>

            {/* Categories */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {categories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-sky-500 text-white'
                      : 'bg-slate-800 text-gray-400 hover:text-white'
                  }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>

            {/* Gift Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCards.map((card) => (
                <Card key={card.id} className="overflow-hidden hover:border-sky-500/50 transition-all" hover>
                  <div className="relative h-48">
                    <Image
                      src={card.image}
                      alt={card.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      quality={85}
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                    {card.popular && (
                      <div className="absolute top-3 right-3">
                        <Badge variant="warning">Popular</Badge>
                      </div>
                    )}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-white font-bold text-xl mb-1">{card.name}</h3>
                      <div className="flex items-baseline gap-2">
                        <span className="text-3xl font-bold text-white">R$ {card.value.toFixed(2)}</span>
                        {card.bonus > 0 && (
                          <Badge variant="success" className="text-xs">
                            +R$ {card.bonus.toFixed(2)} bônus
                          </Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-400">Valor do Gift Card</span>
                        <span className="text-white font-semibold">R$ {card.value.toFixed(2)}</span>
                      </div>
                      {card.bonus > 0 && (
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-gray-400">Bônus Exclusivo</span>
                          <span className="text-green-400 font-semibold">+R$ {card.bonus.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex items-center justify-between text-sm pt-2 border-t border-slate-700">
                        <span className="text-gray-400">Total Creditado</span>
                        <span className="text-sky-400 font-bold text-lg">
                          R$ {(card.value + card.bonus).toFixed(2)}
                        </span>
                      </div>
                    </div>
                    <Button
                      className="w-full mt-6"
                      onClick={() => handlePurchase(card.id)}
                      disabled={selectedCard === card.id}
                    >
                      {selectedCard === card.id ? 'Processando...' : 'Comprar Agora'}
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            {/* Info Section */}
            <Card className="p-6 mt-8">
              <h3 className="text-xl font-bold text-white mb-4">Como funciona</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-sky-500/20 rounded-lg flex items-center justify-center text-xl shrink-0">
                    1️⃣
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Escolha seu Gift Card</h4>
                    <p className="text-gray-400 text-sm">
                      Selecione o valor desejado e ganhe bônus exclusivos.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-sky-500/20 rounded-lg flex items-center justify-center text-xl shrink-0">
                    2️⃣
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Complete o Pagamento</h4>
                    <p className="text-gray-400 text-sm">
                      Pague com segurança usando PIX, cartão ou boleto.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-sky-500/20 rounded-lg flex items-center justify-center text-xl shrink-0">
                    3️⃣
                  </div>
                  <div>
                    <h4 className="text-white font-semibold mb-1">Use Imediatamente</h4>
                    <p className="text-gray-400 text-sm">
                      O crédito é adicionado instantaneamente à sua carteira.
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </main>
        <Footer />
        </div>
      </div>
    </div>
  )
}
