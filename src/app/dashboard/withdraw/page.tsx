'use client'

import { useState } from 'react'
import Link from 'next/link'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import { withdrawalUserWallet } from './actions/withdrawal'
import { demoAnnouncements } from '@/lib/demoAnnouncements'
import { useSession } from '../SessionProvider'

const WITHDRAWAL_METHODS = [
  { value: 'pix', label: 'PIX' },
  { value: 'transfer', label: 'Transferência Bancária' },
] as const

const QUICK_AMOUNTS = [50, 100, 200, 500]
const MIN_AMOUNT = 10
const MAX_AMOUNT = 10_000

const formatCurrency = (value: number) =>
  value.toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export default function DashboardWithdrawPage() {
  const session = useSession()
  const [amount, setAmount] = useState('')
  const [withdrawalMethod, setWithdrawalMethod] = useState<string>(WITHDRAWAL_METHODS[0].value)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [transactionCode, setTransactionCode] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showMethodTooltip, setShowMethodTooltip] = useState(false)

  const numericAmount = parseFloat(amount) || 0
  const isValidAmount = numericAmount >= MIN_AMOUNT && numericAmount <= MAX_AMOUNT

  const handleWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || numericAmount < MIN_AMOUNT) {
      setError(`Valor mínimo para saque é R$ ${MIN_AMOUNT.toFixed(2)}`)
      setSuccess(false)
      return
    }
    if (numericAmount > MAX_AMOUNT) {
      setError(`Valor máximo é R$ ${MAX_AMOUNT.toLocaleString('pt-BR')}`)
      setSuccess(false)
      return
    }
    setLoading(true)
    setError(null)
    setSuccess(false)
    setTransactionCode(null)
    try {
      const result = await withdrawalUserWallet(amount)
      setSuccess(true)
      setAmount('')
      if (result?.transactionCode) setTransactionCode(result.transactionCode)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao processar saque. Tente novamente.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex-1 min-h-0 min-w-0 flex bg-slate-950">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-0 min-w-0">
        <HeaderLogged
          userName={session.userName}
          discriminator={session.discriminator}
          nextLevelXp={session.nextLevelXp}
          xp={session.xp}
          level={session.level}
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
              <div className="mb-6">
                <Link
                  href="/dashboard/wallet"
                  className="text-cyan-400 hover:text-cyan-300 text-sm transition-colors inline-flex items-center gap-1"
                >
                  ← Voltar para Carteira
                </Link>
              </div>

              <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 shadow-xl shadow-cyan-500/5 overflow-hidden max-w-2xl">
                <div className="p-4 sm:p-6 md:p-8">
                  <h1 className="text-2xl sm:text-3xl font-bold text-white mb-0.5">Saque</h1>
                  <p className="text-slate-400 text-sm mb-6">Retire seu saldo com segurança para sua conta.</p>

                  <div className="mb-6 p-4 rounded-xl bg-black/60 border border-cyan-500/20">
                    <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Saldo disponível</p>
                    <p className="text-xl font-semibold text-cyan-400 tabular-nums">R$ 0,00</p>
                  </div>

                  <form onSubmit={handleWithdrawal} className="space-y-6">
                    <div className="relative">
                      <label htmlFor="withdrawal-method" className="block text-sm font-medium text-slate-300 mb-2">
                        Método de saque
                      </label>
                      <div className="flex items-center gap-2">
                        <div className="relative flex-1">
                          <select
                            id="withdrawal-method"
                            value={withdrawalMethod}
                            onChange={(e) => setWithdrawalMethod(e.target.value)}
                            disabled={loading}
                            className="w-full appearance-none px-4 py-2.5 pr-10 rounded-xl bg-black/60 border border-slate-700 text-white focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                          >
                            {WITHDRAWAL_METHODS.map((m) => (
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
                          className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-800 border border-slate-600 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 flex items-center justify-center transition-colors text-sm font-medium"
                          aria-label="Ajuda"
                        >
                          ?
                        </button>
                      </div>
                      {showMethodTooltip && (
                        <div className="absolute left-0 top-full mt-2 z-10 w-72 p-3 rounded-lg bg-slate-800 border border-slate-600 text-xs text-slate-300 shadow-xl">
                          PIX é creditado em instantes. Transferência bancária pode levar até 1 dia útil.
                        </div>
                      )}
                    </div>

                    <div>
                      <label htmlFor="amount" className="block text-sm font-medium text-slate-300 mb-2">
                        Valor a sacar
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
                        className="w-full px-4 py-2.5 rounded-xl bg-black/60 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all disabled:opacity-50"
                      />
                      <p className="mt-1.5 text-xs text-slate-500">
                        Min. R$ {formatCurrency(MIN_AMOUNT)} – Máx. R$ {formatCurrency(MAX_AMOUNT)}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm font-medium text-slate-400 mb-2">Valores rápidos</p>
                      <div className="flex flex-wrap gap-2">
                        {QUICK_AMOUNTS.map((value) => (
                          <button
                            key={value}
                            type="button"
                            onClick={() => setAmount(value.toString())}
                            disabled={loading}
                            className="px-4 py-2 rounded-xl bg-black/50 border border-slate-700 text-white hover:border-cyan-500/50 hover:bg-cyan-500/10 text-sm font-medium transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                          >
                            R$ {value}
                          </button>
                        ))}
                      </div>
                    </div>

                    {error && (
                      <div className="p-3 rounded-xl bg-red-950/30 border border-red-500/30 text-red-300 text-sm">
                        {error}
                      </div>
                    )}
                    {success && (
                      <div className="p-3 rounded-xl bg-emerald-950/30 border border-emerald-500/30 text-emerald-300 text-sm">
                        Saque solicitado com sucesso.
                        {transactionCode && <div className="mt-1 text-xs font-mono">Código: {transactionCode}</div>}
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={loading || !amount || !isValidAmount}
                      className="w-full py-3 px-5 rounded-xl font-semibold text-white bg-cyan-500 hover:bg-cyan-400 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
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
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v2m4 0h10M7 15l4 4m0 0l4-4m-4 4V9" />
                          </svg>
                          Confirmar Saque
                        </>
                      )}
                    </button>
                  </form>

                  <div className="mt-6 pt-4 border-t border-slate-700/50">
                    <p className="text-xs text-slate-500">
                      Todas as transações são criptografadas e seguras. O valor será enviado para os dados cadastrados.
                    </p>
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
