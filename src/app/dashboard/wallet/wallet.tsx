'use client'

import AnnouncementBanner from '@/components/AnnouncementBanner'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'
import { demoAnnouncements } from '@/lib/demoAnnouncements'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { useState } from 'react'
import { useSession } from '../SessionProvider'
const Footer = dynamic(() => import('@/components/Footer'), { ssr: true })

const transactionHistory = [
  { id: '1', type: 'deposit', amount: 100.00, date: '15/02/2024', description: 'Depósito via PIX', status: 'completed' },
  { id: '2', type: 'withdrawal', amount: -50.00, date: '14/02/2024', description: 'Saque para conta bancária', status: 'completed' },
  { id: '3', type: 'bet_win', amount: 45.50, date: '14/02/2024', description: 'Vitória em VALORANT', status: 'completed' },
  { id: '4', type: 'bet_loss', amount: -25.00, date: '13/02/2024', description: 'Derrota em League of Legends', status: 'completed' },
  { id: '5', type: 'token_purchase', amount: -30.00, date: '12/02/2024', description: 'Compra de 10 tokens', status: 'completed' },
  { id: '6', type: 'mission_reward', amount: 15.00, date: '11/02/2024', description: 'Recompensa de missão diária', status: 'completed' },
  { id: '7', type: 'deposit', amount: 200.00, date: '10/02/2024', description: 'Depósito via cartão', status: 'pending' },
]

const voucherHistory = [
  { id: '1', code: 'WELCOME2024', value: 50.00, used: true, usedAt: '15/01/2024', expiresAt: '31/12/2024' },
  { id: '2', code: 'FIRSTWIN', value: 25.00, used: true, usedAt: '20/01/2024', expiresAt: '31/12/2024' },
  { id: '3', code: 'STREAK7', value: 100.00, used: false, expiresAt: '31/03/2024' },
]
export default function WalletPage({ walletInfo }: { walletInfo: any }) {
  const [activeTab, setActiveTab] = useState<'overview' | 'history' | 'voucher'>('overview')
  const session = useSession();

  const getTransactionIcon = (type: string) => {
    switch (type) {
      case 'deposit':
        return '💰'
      case 'withdrawal':
        return '💸'
      case 'bet_win':
        return '🏆'
      case 'bet_loss':
        return '💀'
      case 'token_purchase':
        return '🎫'
      case 'mission_reward':
        return '⭐'
      default:
        return '📌'
    }
  }

  const getTransactionColor = (type: string) => {
    if (type === 'bet_win' || type === 'mission_reward' || type === 'deposit') {
      return 'text-green-400'
    }
    if (type === 'bet_loss' || type === 'withdrawal' || type === 'token_purchase') {
      return 'text-red-400'
    }
    return 'text-gray-400'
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
        <main className="flex-1 px-4 py-4 sm:px-6 sm:py-6">
          <div className="container-responsive">
            <div className="mb-6">
              <EmailVerificationBanner
                email={session.email}
                isVerified={session.isVerified}
                onResendEmail={() => alert('Email de verificação reenviado!')}
              />
            </div>
            <div className="mb-6">
              <AnnouncementBanner items={demoAnnouncements} />
            </div>
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold text-white mb-2">Carteira</h1>
              <p className="text-gray-400">
                Gerencie seu saldo. Acompanhe seus ganhos de Missões, Apostas e Torneios.
              </p>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
              {[
                { id: 'overview', label: 'Visão Geral' },
                { id: 'history', label: 'Histórico' },
                { id: 'voucher', label: 'Cupons' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'bg-sky-500 text-white'
                      : 'bg-slate-800 text-gray-400 hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            {activeTab === 'overview' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Coins Card */}
                <Card className="p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-amber-600 rounded-xl flex items-center justify-center text-3xl">
                      💰
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">R$ {walletInfo.balance.toFixed(2)}</h3>
                      <p className="text-gray-400">Saldo disponível</p>
                    </div>
                  </div>

                  <div className="space-y-4 mb-6">
                    <div>
                      <p className="text-gray-400 text-sm mb-1">Usar</p>
                      <p className="text-white">Para fazer apostas e participar de torneios.</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm mb-1">Obter</p>
                      <p className="text-white">De <strong>Missões Diárias</strong>, <strong>Apostas Vencedoras</strong> e <strong>Torneios</strong>.</p>
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Link href="/dashboard/deposit" className="flex-1">
                      <Button className="w-full">Depositar</Button>
                    </Link>
                    <Link href="/dashboard/withdraw" className="flex-1">
                      <Button variant="outline" className="w-full">Sacar</Button>
                    </Link>
                  </div>
                </Card>

                {/* Summary Stats */}
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Resumo</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div>
                      <p className="text-gray-400 text-sm">Total Depositado</p>
                      <p className="text-white font-bold text-xl">R$ {walletInfo.totalDeposits.toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Total Sacado</p>
                      <p className="text-white font-bold text-xl">R$ {Math.abs(walletInfo.totalWithdrawals).toFixed(2)}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Total Ganho</p>
                      <p className="text-green-400 font-bold text-xl">+R$ {"00"}</p>
                    </div>
                    <div>
                      <p className="text-gray-400 text-sm">Saldo Atual</p>
                      <p className="text-sky-400 font-bold text-xl">R$ {walletInfo.balance.toFixed(2)}</p>
                    </div>
                  </div>
                </Card>
              </div>
            )}

            {activeTab === 'history' && (
              <Card className="p-6">
                <h3 className="text-lg font-bold text-white mb-4">Histórico de Transações</h3>
                <div className="space-y-3">
                  {transactionHistory.map((transaction) => (
                    <div
                      key={transaction.id}
                      className="flex items-center justify-between p-4 bg-slate-800/50 rounded-lg border border-slate-700 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-slate-700 rounded-lg flex items-center justify-center text-2xl">
                          {getTransactionIcon(transaction.type)}
                        </div>
                        <div>
                          <p className="text-white font-medium">{transaction.description}</p>
                          <p className="text-gray-500 text-sm">{transaction.date}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {transaction.status === 'pending' && (
                          <Badge variant="warning">Pendente</Badge>
                        )}
                        <span className={`font-bold text-lg ${getTransactionColor(transaction.type)}`}>
                          {transaction.amount >= 0 ? '+' : ''}R$ {Math.abs(transaction.amount).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            )}

            {activeTab === 'voucher' && (
              <div className="space-y-6">
                {/* Redeem Voucher */}
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Resgatar Cupom</h3>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      placeholder="Digite o código do cupom"
                      className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-sky-500"
                    />
                    <Button>Resgatar</Button>
                  </div>
                </Card>

                {/* Voucher History */}
                <Card className="p-6">
                  <h3 className="text-lg font-bold text-white mb-4">Meus Cupons</h3>
                  <div className="space-y-3">
                    {voucherHistory.map((voucher) => (
                      <div
                        key={voucher.id}
                        className={`p-4 rounded-lg border ${
                          voucher.used
                            ? 'bg-slate-800/30 border-slate-700 opacity-60'
                            : 'bg-slate-800/50 border-sky-500/30'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <p className="text-white font-mono font-bold">{voucher.code}</p>
                              {voucher.used ? (
                                <Badge variant="default">Usado</Badge>
                              ) : (
                                <Badge variant="success">Disponível</Badge>
                              )}
                            </div>
                            <p className="text-gray-400 text-sm">
                              Valor: <span className="text-green-400 font-medium">R$ {voucher.value.toFixed(2)}</span>
                            </p>
                            {voucher.used ? (
                              <p className="text-gray-500 text-xs mt-1">Usado em {voucher.usedAt}</p>
                            ) : (
                              <p className="text-gray-500 text-xs mt-1">Expira em {voucher.expiresAt}</p>
                            )}
                          </div>
                          {!voucher.used && (
                            <Button size="sm" variant="outline">
                              Usar
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              </div>
            )}
          </div>
        </main>
        <Footer />
        </div>
      </div>
    </div>
  )
}
