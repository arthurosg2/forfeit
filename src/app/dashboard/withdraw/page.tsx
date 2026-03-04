'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import HeaderLogged from '@/components/HeaderLogged'
import Sidebar from '@/components/Sidebar'
import Footer from '@/components/Footer'
import EmailVerificationBanner from '@/components/EmailVerificationBanner'
import AnnouncementBanner from '@/components/AnnouncementBanner'
import { getWithdrawWalletInfo, withdrawalUserWallet } from './actions/withdrawal'
import { demoAnnouncements } from '@/lib/demoAnnouncements'
import { useSession } from '../SessionProvider'

const WITHDRAWAL_METHODS = [
  { value: 'pix', label: 'PIX' },
  { value: 'transfer', label: 'Transferência Bancária' },
] as const

const QUICK_AMOUNTS = [50, 100, 200, 500]
const MIN_AMOUNT = 10
const MAX_AMOUNT = 10_000

export default function DashboardWithdrawPage() {
  const session = useSession()
  const [amount, setAmount] = useState('')
  const [withdrawalMethod, setWithdrawalMethod] = useState<string>(WITHDRAWAL_METHODS[0].value)
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState(false)
  const [transactionCode, setTransactionCode] = useState<string | null>(null)
  const [message, setMessage] = useState('')
  const [showMethodTooltip, setShowMethodTooltip] = useState(false)
  const [balance, setBalance] = useState<number | null>(null)

  useEffect(() => {
    getWithdrawWalletInfo().then((info) => {
      if (info) setBalance(info.balance)
    })
  }, [])

  const numericAmount = parseFloat(amount) || 0
  const currentBalance = balance ?? 0
  const isValidAmount = numericAmount >= MIN_AMOUNT && numericAmount <= MAX_AMOUNT
  const exceedsBalance = numericAmount > currentBalance
  const errorAmount = amount && (!isValidAmount || exceedsBalance)

  const handleWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!amount || numericAmount < MIN_AMOUNT) {
      setMessage(`Valor mínimo para saque é R$ ${MIN_AMOUNT.toFixed(2)}`)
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
      const result = await withdrawalUserWallet(amount)
      setSuccess(true)
      setMessage('Saque solicitado com sucesso.')
      setAmount('')
      setBalance((b) => (b != null ? b - numericAmount : b))
      if (result?.transactionCode) setTransactionCode(result.transactionCode)
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Erro ao processar saque. Tente novamente.')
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
        <HeaderLogged userName={session.userName} discriminator={session.discriminator} />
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
                <div className="rounded-2xl border border-slate-800/80 bg-slate-900/50 shadow-xl shadow-cyan-500/5 overflow-hidden">
                  <div className="p-4 sm:p-6 md:p-8">
                    <div className="mb-8">
                      <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-500">
                        Saque
                      </h1>
                      <p className="text-slate-400 mt-1 text-sm">Retire seu saldo com segurança para sua conta.</p>
                    </div>

                    <div className="mb-6 p-4 rounded-xl bg-black/60 border border-cyan-500/20">
                      <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Saldo disponível</p>
                      <p className="text-xl font-semibold text-cyan-400 tabular-nums">
                        R$ {balance != null ? formatCurrency(balance) : '0,00'}
                      </p>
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
                              className="w-full appearance-none px-4 py-3 pr-10 rounded-xl bg-black/60 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/30 transition-all"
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
                            className="flex-shrink-0 w-8 h-8 rounded-lg bg-slate-800 border border-slate-600 text-slate-400 hover:text-cyan-400 hover:border-cyan-500/40 flex items-center justify-center transition-colors"
                            aria-label="Ajuda"
                          >
                            <span className="text-sm font-medium">?</span>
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
                              : numericAmount > MAX_AMOUNT
                                ? `Máximo: R$ ${formatCurrency(MAX_AMOUNT)}`
                                : exceedsBalance
                                  ? 'Saldo insuficiente'
                                  : ''}
                          </p>
                        )}
                        <p className="mt-1.5 text-xs text-slate-500">
                          Mín. R$ {formatCurrency(MIN_AMOUNT)} — Máx. R$ {formatCurrency(MAX_AMOUNT)}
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
                              className="px-4 py-2.5 rounded-xl bg-black/50 border border-slate-700 text-cyan-400 hover:border-cyan-500/50 hover:bg-cyan-500/10 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
                            >
                              R$ {value}
                            </button>
                          ))}
                        </div>
                      </div>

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

                      <button
                        type="submit"
                        disabled={loading || !amount || !isValidAmount || exceedsBalance}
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
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v2m4 0h10M7 15l4 4m0 0l4-4m-4 4V9" />
                            </svg>
                            Confirmar Saque
                          </>
                        )}
                      </button>
                    </form>

                    <div className="mt-6 p-4 rounded-xl bg-slate-800/30 border border-slate-700/50">
                      <p className="text-xs text-cyan-400/90">
                        Todas as transações são criptografadas e seguras. O valor será enviado para os dados cadastrados.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="relative rounded-2xl border border-slate-700/80 bg-slate-800/60 overflow-hidden p-5 pr-4">
                    <div className="absolute right-0 top-0 w-28 h-full bg-gradient-to-l from-cyan-500/10 to-transparent pointer-events-none" />
                    <div className="relative">
                      <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center mb-3">
                        <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v2m4 0h10M7 15l4 4m0 0l4-4m-4 4V9" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">Como sacar</h3>
                      <p className="text-sm text-slate-300 mb-4">
                        Escolha PIX ou Transferência Bancária, informe o valor disponível e confirme. O dinheiro cai na conta que você cadastrou — PIX na hora, transferência em até 1 dia útil.
                      </p>
                      <Link href="/how-it-works" className="inline-flex items-center gap-1.5 text-sm font-medium text-cyan-400 hover:text-cyan-300 border border-cyan-400/50 hover:border-cyan-400 rounded-lg px-3 py-2 transition-colors">
                        Saiba mais
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </Link>
                    </div>
                  </div>

                  <div className="relative rounded-2xl border border-slate-700/80 bg-slate-800/60 overflow-hidden p-5 pr-4">
                    <div className="absolute right-0 top-0 w-24 h-full bg-gradient-to-l from-amber-500/10 to-transparent pointer-events-none" />
                    <div className="relative">
                      <div className="w-12 h-12 rounded-xl bg-amber-500/20 border border-amber-500/30 flex items-center justify-center mb-3">
                        <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-1">Prazos</h3>
                      <p className="text-sm text-slate-300 mb-4">
                        <span className="text-cyan-400 font-medium">PIX</span> — creditado em instantes. <span className="text-amber-400 font-medium">Transferência bancária</span> — até 1 dia útil. Mantenha seus dados de conta atualizados para não atrasar o recebimento.
                      </p>
                      <Link href="/dashboard/settings" className="inline-flex items-center gap-1.5 text-sm font-medium text-amber-400 hover:text-amber-300 border border-amber-400/50 hover:border-amber-400 rounded-lg px-3 py-2 transition-colors">
                        Dados bancários
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                      </Link>
                    </div>
                  </div>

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
                        Saque mínimo de <span className="text-white font-semibold">R$ 10</span> e máximo de <span className="text-white font-semibold">R$ 10.000</span> por operação. Só é possível sacar o saldo disponível. Transações criptografadas e ambiente seguro.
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
