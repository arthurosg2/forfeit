'use client'

import { useState } from 'react'
import Link from 'next/link'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import { depositUserWallet } from './action/deposit'
import { demoAnnouncements } from '@/lib/demoAnnouncements'
import { useSession } from '../SessionProvider'

const PAYMENT_METHODS = [
  { value: 'pix', label: 'PIX' },
  { value: 'boleto', label: 'Boleto Bancário' },
  { value: 'transfer', label: 'Transferência Bancária' },
] as const

const QUICK_AMOUNTS = [50, 100, 200, 500]
const MIN_AMOUNT = 10
const MAX_AMOUNT = 10_000

export default function DashboardDepositPage() {
  const session = useSession()
  const [amount, setAmount] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<string>(PAYMENT_METHODS[0].value)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [transactionCode, setTransactionCode] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [showMethodTooltip, setShowMethodTooltip] = useState(false)
  const [balance] = useState(0)

  const numericAmount = parseFloat(amount) || 0
  const isValidAmount = numericAmount >= MIN_AMOUNT && numericAmount <= MAX_AMOUNT
  const errorAmount = amount && !isValidAmount

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || numericAmount < MIN_AMOUNT) {
      setMessage(`Valor mínimo é R$ ${MIN_AMOUNT.toFixed(2)}`)
      setSuccess(false)
      return
    }
    if (numericAmount > MAX_AMOUNT) {
      setMessage(`Valor máximo é R$ ${MAX_AMOUNT.toLocaleString('pt-BR')}`)
      setSuccess(false)
      return
    }
    setLoading(true)
    setMessage('')
    setSuccess(false)
    setTransactionCode(null)
    try {
      const response = await depositUserWallet(amount, session.user_id)
      if (response.success) {
        setMessage(response.message ?? 'Depósito realizado com sucesso.')
        setSuccess(true)
        setAmount('')
      } else {
        setMessage(response.message ?? 'Erro ao processar. Tente novamente.')
        setSuccess(false)
      }
    } catch {
      setMessage('Erro ao processar depósito. Tente novamente.')
      setSuccess(false)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (value: number) =>
    value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

  return (
    <div className="flex-1 min-h-0 min-w-0 flex bg-black">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-0 min-w-0">
        <HeaderLogged
          userName={session.user_name}
          discriminator={session.discriminator}
          nextLevelXp={session.nextLevelXp}
          xp={session.nivelData.current_xp}
          level={session.nivelData.current_level}
        />        
        <div className="flex-1 min-h-0 overflow-y-auto flex flex-col bg-gradient-to-b from-slate-950 via-black to-cyan-950/20">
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
            <div className="mb-6">
              <Link
                href="/dashboard/wallet"
                className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors inline-flex items-center gap-1"
              >
                ← Voltar para Carteira
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-[1fr,320px] lg:grid-cols-[1fr,380px] gap-6 md:gap-8 items-start">
              {/* Coluna esquerda: formulário de depósito */}
              <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 shadow-xl shadow-cyan-500/5 overflow-hidden">
                <div className="p-4 sm:p-6 md:p-8">
                {/* Título */}
                <div className="mb-8">
                  <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-500">
                    Depósito
                  </h1>
                  <p className="text-slate-400 mt-1 text-sm">Escolha o método e o valor para alimentar sua carteira.</p>
                </div>

                {/* Resumo do saldo */}
                <div className="mb-6 p-4 rounded-xl bg-black/60 border border-cyan-500/20">
                  <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Saldo disponível</p>
                  <p className="text-xl font-semibold text-cyan-400 tabular-nums">R$ {formatCurrency(balance)}</p>
                </div>

                <form onSubmit={handleDeposit} className="space-y-6">
                  {/* Método de depósito */}
                  <div className="relative">
                    <label htmlFor="payment-method" className="block text-sm font-medium text-slate-300 mb-2">
                      Método de depósito
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="relative flex-1">
                        <select
                          id="payment-method"
                          value={paymentMethod}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          disabled={loading}
                          className="w-full appearance-none px-4 py-3 pr-10 rounded-xl bg-black/60 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                        >
                          {PAYMENT_METHODS.map((m) => (
                            <option key={m.value} value={m.value}>
                              {m.label}
                            </option>
                          ))}
                        </select>
                        <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                      <button
                        type="button"
                        onMouseEnter={() => setShowMethodTooltip(true)}
                        onMouseLeave={() => setShowMethodTooltip(false)}
                        className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-800 border border-slate-600 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 flex items-center justify-center transition-colors"
                        aria-label="Ajuda"
                      >
                        <span className="text-sm font-medium">?</span>
                      </button>
                    </div>
                    {showMethodTooltip && (
                      <div className="absolute left-0 top-full mt-2 z-10 w-72 p-3 rounded-lg bg-slate-800 border border-slate-600 text-xs text-slate-300 shadow-xl">
                        Escolha como deseja depositar: PIX é instantâneo; boleto e transferência podem levar até 1 dia útil.
                      </div>
                    )}
                  </div>

                  {/* Valor */}
                  <div>
                    <label htmlFor="amount" className="block text-sm font-medium text-slate-300 mb-2">
                      Valor a depositar
                    </label>
                    <input
                      id="amount"
                      type="number"
                      step="0.01"
                      min={MIN_AMOUNT}
                      max={MAX_AMOUNT}
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      placeholder="Digite o valor"
                      disabled={loading}
                      className={`w-full px-4 py-3 rounded-xl bg-black/60 border text-white placeholder-slate-500 focus:outline-none focus:ring-2 transition-all ${
                        errorAmount
                          ? 'border-red-500/60 focus:border-red-500 focus:ring-red-500/20'
                          : 'border-slate-700 focus:border-cyan-500/50 focus:ring-cyan-500/30'
                      }`}
                    />
                    {errorAmount && (
                      <p className="mt-2 text-sm text-red-400">
                        {numericAmount < MIN_AMOUNT
                          ? `Mínimo: R$ ${formatCurrency(MIN_AMOUNT)}`
                          : `Máximo: R$ ${formatCurrency(MAX_AMOUNT)}`}
                      </p>
                    )}
                    <p className="mt-1.5 text-xs text-slate-500">
                      Mín. R$ {formatCurrency(MIN_AMOUNT)} — Máx. R$ {formatCurrency(MAX_AMOUNT)}
                    </p>
                  </div>

                  {/* Valores rápidos */}
                  <div>
                    <p className="text-sm font-medium text-slate-400 mb-2">Valores rápidos</p>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_AMOUNTS.map((value) => (
                        <button
                          key={value}
                          type="button"
                          onClick={() => setAmount(value.toString())}
                          disabled={loading}
                          className="px-4 py-2.5 rounded-xl bg-black/50 border border-slate-700 text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                        >
                          R$ {value}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Mensagem de erro/sucesso */}
                  {message && (
                    <div
                      className={`p-4 rounded-xl border ${
                        success ? 'bg-emerald-950/30 border-emerald-500/30 text-emerald-300' : 'bg-red-950/30 border-red-500/30 text-red-300'
                      }`}
                    >
                      <p className="text-sm font-medium">{success ? 'Sucesso' : 'Erro'}</p>
                      <p className="text-sm mt-0.5 opacity-90">{message}</p>
                      {success && transactionCode && (
                        <p className="text-xs mt-2 font-mono opacity-80">Código: {transactionCode}</p>
                      )}
                    </div>
                  )}

                  {/* Botão confirmar */}
                  <button
                    type="submit"
                    disabled={loading || !amount || !isValidAmount}
                    className="w-full py-4 px-6 rounded-xl font-semibold text-white bg-cyan-500 hover:bg-cyan-400 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                        </svg>
                        Processando...
                      </>
                    ) : (
                      <>
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Confirmar Depósito
                      </>
                    )}
                  </button>
                </form>

                {/* Mensagem de segurança */}
                <div className="mt-6 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
                  <p className="text-xs text-cyan-400/90">
                    Todas as transações são criptografadas e seguras. Seus dados estão protegidos.
                  </p>
                </div>
                </div>
              </div>

              {/* Coluna direita: banners informativos */}
              <div className="space-y-4">
                {/* Banner: Como depositar */}
                <div className="relative rounded-2xl border border-slate-700/80 bg-slate-800/60 overflow-hidden p-5 pr-4">
                  <div className="absolute right-0 top-0 w-28 h-full bg-gradient-to-l from-cyan-500/10 to-transparent pointer-events-none" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mb-3">
                      <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">Como depositar</h3>
                    <p className="text-sm text-slate-300 mb-4">
                      Escolha o método (PIX, Boleto ou Transferência), informe o valor e confirme. O saldo é creditado na hora no PIX ou em até 1 dia útil nos outros métodos.
                    </p>
                    <Link href="/how-it-works" className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 border border-cyan-400/50 hover:border-cyan-400 rounded-lg px-3 py-2 transition-colors">
                      Saiba mais
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </Link>
                  </div>
                </div>

                {/* Banner: Métodos de pagamento */}
                <div className="relative rounded-2xl border border-slate-700/80 bg-slate-800/60 overflow-hidden p-5 pr-4">
                  <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mb-3">
                      <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">Métodos aceitos</h3>
                    <p className="text-sm text-slate-300 mb-4">
                      <span className="text-cyan-400 font-medium">PIX</span> — instantâneo. <span className="text-amber-400 font-medium">Boleto</span> e <span className="text-amber-400 font-medium">Transferência</span> — processados em até 1 dia útil. Todos com a mesma segurança.
                    </p>
                    <Link href="/dashboard/wallet" className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400 hover:text-amber-300 border border-amber-400/50 hover:border-amber-400 rounded-lg px-3 py-2 transition-colors">
                      Ver carteira
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </Link>
                  </div>
                </div>

                {/* Banner: Limites e segurança */}
                <div className="relative rounded-2xl border border-slate-700/80 bg-slate-800/60 overflow-hidden p-5 pr-4">
                  <div className="absolute right-0 top-0 w-20 h-full bg-gradient-to-l from-emerald-500/10 to-transparent pointer-events-none" />
                  <div className="relative">
                    <div className="w-12 h-12 rounded-xl bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center mb-3">
                      <svg className="w-6 h-6 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    </div>
                    <h3 className="text-lg font-bold text-white mb-1">Limites e segurança</h3>
                    <p className="text-sm text-slate-300 mb-4">
                      Depósito mínimo de <span className="text-white font-semibold">R$ 10</span> e máximo de <span className="text-white font-semibold">R$ 10.000</span> por operação. Todas as transações usam criptografia e são processadas em ambiente seguro.
                    </p>
                    <Link href="/terms" className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 hover:text-emerald-300 border border-emerald-400/50 hover:border-emerald-400 rounded-lg px-3 py-2 transition-colors">
                      Termos de uso
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
        </div>
      </div>
    </div>
  )
}
