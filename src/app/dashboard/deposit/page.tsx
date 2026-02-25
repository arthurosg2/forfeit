'use client';

import { useState } from 'react';
import Link from 'next/link';
import HeaderLogged from '@/components/HeaderLogged';
import Sidebar from '@/components/Sidebar';
import Footer from '@/components/Footer';
import EmailVerificationBanner from '@/components/EmailVerificationBanner';
import AnnouncementBanner from '@/components/AnnouncementBanner';
import { depositUserWallet } from './action/deposit';
import { demoAnnouncements } from '@/lib/demoAnnouncements';
import { useSession } from '../SessionProvider';

export default function DashboardDepositPage() {
  const session = useSession()
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [transactionCode, setTransactionCode] = useState<string | null>(null);
  const [message, setMessage] = useState<string>('');

  const handleDeposit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) < 10) {
      setMessage('Valor mínimo é R$ 10,00');
      setSuccess(false);
      return;
    }
    setLoading(true);
    setMessage('');
    setSuccess(false);
    setTransactionCode(null);
    try {
      const response = await depositUserWallet(amount, session.userId);
      if (response.success) {
        setMessage(response.message);
        setSuccess(true);
        setAmount('');
      } else {
        setMessage(response.message || 'Erro desconhecido');
        setSuccess(false);
      }
    } catch (err) {
      setMessage('Erro ao processar depósito. Tente novamente.');
      setSuccess(false);
    } finally {
      setLoading(false);
    }
  };

  const quickAmounts = [50, 100, 200, 500];

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <HeaderLogged userName={session.userName} discriminator={session.discriminator} nextLevelXp={session.nextLevelXp} xp={session.xp} level={session.level}/>
        <main className="flex-1 px-6 py-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto">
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
              <Link href="/dashboard/wallet" className="text-sky-400 hover:text-sky-300 text-sm">
                ← Voltar para Carteira
              </Link>
            </div>
            <div className="flex justify-center">
              <div className="relative max-w-md w-full group/card">
                <div className="absolute -inset-1 bg-gradient-to-r from-sky-500 via-cyan-400 to-sky-500 rounded-3xl blur-xl opacity-40 animate-deposit-glow" />
                <div className="absolute -inset-0.5 rounded-3xl bg-gradient-to-r from-sky-500/50 via-cyan-400/50 to-sky-500/50 opacity-90 animate-deposit-glow" />
                <div className="relative bg-slate-900/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-sky-500/40 overflow-hidden">
                  <div className="relative p-8">
                    <div className="text-center mb-8">
                      <div className="relative inline-block animate-deposit-pulse-slow">
                        <div className="absolute inset-0 bg-sky-500 rounded-full blur-xl opacity-50 animate-pulse" />
                        <div className="relative inline-flex items-center justify-center w-20 h-20 bg-slate-800 rounded-full border-2 border-sky-500/60 mb-4 shadow-lg shadow-sky-500/20">
                          <svg className="w-10 h-10 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                          </svg>
                        </div>
                      </div>
                      <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-400 to-cyan-400 mb-2 tracking-tight">
                        Depositar
                      </h1>
                      <p className="text-slate-400 text-sm">Alimente sua carteira</p>
                    </div>
                    <form onSubmit={handleDeposit} className="space-y-6">
                      <div>
                        <label htmlFor="amount" className="block text-sm font-bold text-sky-400 mb-3 uppercase tracking-wider flex items-center gap-2">
                          <span className="w-2 h-2 bg-sky-400 rounded-full animate-pulse" />
                          Valor do Depósito
                        </label>
                        <div className="relative group">
                          <div className="relative flex items-center">
                            <span className="absolute left-5 text-2xl font-bold text-sky-400">R$</span>
                            <input
                              id="amount"
                              type="number"
                              step="0.01"
                              min="10"
                              max="10000"
                              value={amount}
                              onChange={(e) => setAmount(e.target.value)}
                              placeholder="0.00"
                              className="w-full pl-16 pr-6 py-5 bg-slate-800/80 border-2 border-sky-500/30 rounded-xl focus:border-sky-400 focus:ring-2 focus:ring-sky-400/30 text-2xl font-bold text-white placeholder-slate-600 transition-all"
                              disabled={loading}
                              required
                            />
                          </div>
                        </div>
                        <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 font-mono">
                          <span className="px-2 py-1 bg-slate-800/50 rounded border border-sky-500/20">MIN: R$ 10.00</span>
                          <span className="px-2 py-1 bg-slate-800/50 rounded border border-sky-500/20">MAX: R$ 10.000</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-sky-400 mb-3 uppercase tracking-widest flex items-center gap-2">
                          <span className="animate-deposit-pulse-slow">⚡</span> Valores rápidos
                        </p>
                        <div className="grid grid-cols-4 gap-3">
                          {quickAmounts.map((value) => (
                            <button
                              key={value}
                              type="button"
                              onClick={() => setAmount(value.toString())}
                              disabled={loading}
                              className="relative group"
                            >
                              <div className="relative py-3 px-2 bg-slate-800 hover:bg-slate-700 border-2 border-sky-500/30 hover:border-sky-400 rounded-lg text-sm font-bold text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed">
                                <div className="text-xs text-sky-400 mb-1">R$</div>
                                <div>{value}</div>
                              </div>
                            </button>
                          ))}
                        </div>
                      </div>
                      {message && (
                        <div className={`relative ${success ? '' : 'opacity-90'}`}>
                          <div className={`relative p-4 rounded-xl border-2 ${success ? 'bg-green-950/70 border-green-500/50' : 'bg-red-950/70 border-red-500/50'}`}>
                            <div className="flex items-start gap-3">
                              <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${success ? 'bg-green-500' : 'bg-red-500'}`}>
                                {success ? (
                                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                  </svg>
                                ) : (
                                  <span className="text-white text-xs font-bold">!</span>
                                )}
                              </div>
                              <div>
                                <p className={`text-sm font-bold ${success ? 'text-green-400' : 'text-red-400'}`}>
                                  {success ? 'Depósito realizado!' : 'Erro'}
                                </p>
                                <p className={`text-sm mt-1 font-mono ${success ? 'text-green-300' : 'text-red-300'}`}>{message}</p>
                                {success && transactionCode && (
                                  <p className="text-xs text-green-500 mt-2 font-mono bg-green-950/50 px-2 py-1 rounded inline-block">TX: {transactionCode}</p>
                                )}
                              </div>
                            </div>
                          </div>
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={loading || !amount || parseFloat(amount) < 10}
                        className="relative w-full group"
                      >
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-500 via-cyan-400 to-sky-500 rounded-xl blur opacity-40 group-hover:opacity-70 transition-opacity duration-300 animate-deposit-glow" />
                        <div className="relative py-5 px-6 bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 rounded-xl font-black text-white uppercase tracking-widest transition-all duration-300 transform group-hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none shadow-lg shadow-sky-500/30 border border-sky-400/30">
                          {loading ? (
                            <span className="flex items-center justify-center gap-3">
                              <svg className="animate-spin h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                              Processando...
                            </span>
                          ) : (
                            <span className="flex items-center justify-center gap-3">
                              <svg className="w-6 h-6 animate-deposit-pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              Confirmar depósito
                            </span>
                          )}
                        </div>
                      </button>
                    </form>
                    <div className="mt-6 p-4 bg-slate-800/50 border border-sky-500/20 rounded-xl">
                      <div className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <div>
                          <p className="text-xs font-bold text-sky-400 uppercase tracking-wider">Transação segura</p>
                          <p className="text-xs text-slate-400 mt-1 font-mono">Criptografia 256-bit • Processamento instantâneo</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
      <style jsx>{`
        @keyframes deposit-glow {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.7; }
        }
        @keyframes deposit-pulse-slow {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.7; }
        }
        .animate-deposit-glow {
          animation: deposit-glow 2.5s ease-in-out infinite;
        }
        .animate-deposit-pulse-slow {
          animation: deposit-pulse-slow 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
