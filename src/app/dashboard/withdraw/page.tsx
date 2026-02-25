'use client';

import AnnouncementBanner from '@/components/AnnouncementBanner';
import EmailVerificationBanner from '@/components/EmailVerificationBanner';
import Footer from '@/components/Footer';
import HeaderLogged from '@/components/HeaderLogged';
import Sidebar from '@/components/Sidebar';
import { demoAnnouncements } from '@/lib/demoAnnouncements';
import Link from 'next/link';
import { useState } from 'react';
import { useSession } from '../SessionProvider';
import { withdrawalUserWallet } from './actions/withdrawal';

export default function DashboardWithdrawPage() {
  const session = useSession()
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [transactionCode, setTransactionCode] = useState<string | null>(null);

  const handleWithdrawal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || parseFloat(amount) < 10) {
      setError('Valor mínimo para saque é R$ 10,00');
      return;
    }
    setLoading(true);
    setError(null);
    setSuccess(false);
    setTransactionCode(null);
    try {
      const result = await withdrawalUserWallet(amount);
      setSuccess(true);
      setAmount('');
      if (result?.transactionCode) setTransactionCode(result.transactionCode);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao processar saque. Tente novamente.');
    } finally {
      setLoading(false);
    }
  };

  const quickAmounts = [50, 100, 200, 500];

  return (
    <div className="min-h-screen bg-slate-950 flex">
      <Sidebar />
      <div className="flex-1 flex flex-col min-h-screen">
        <HeaderLogged userName={session.userName} discriminator={session.discriminator} nextLevelXp={session.nextLevelXp} xp={session.xp} level={session.level} />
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
              <div className="relative max-w-md w-full">
                <div className="relative bg-slate-900/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-sky-500/40 overflow-hidden">
                  <div className="relative p-8">
                    <div className="text-center mb-8">
                      <div className="relative inline-flex items-center justify-center w-20 h-20 bg-slate-800 rounded-full border-2 border-sky-500/60 mb-4 shadow-lg shadow-sky-500/20">
                        <svg className="w-10 h-10 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 16c1.657 0 3-.895 3-2s-1.343-2-3-2-3-.895-3-2 1.343-2 3-2m0 8c-1.11 0-2.08-.402-2.599-1M12 16v1m0-1V7m0 0V6m0 1c1.11 0 2.08.402 2.599 1M3 12a9 9 0 1018 0 9 9 0 00-18 0z" />
                        </svg>
                      </div>
                      <h1 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-sky-300 via-sky-400 to-cyan-400 mb-2 tracking-tight">
                        Sacar
                      </h1>
                      <p className="text-slate-400 text-sm">Retire seu saldo com segurança</p>
                    </div>
                    <form onSubmit={handleWithdrawal} className="space-y-6">
                      <div>
                        <label htmlFor="amount" className="block text-sm font-bold text-sky-400 mb-3 uppercase tracking-wider">
                          Valor do Saque
                        </label>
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
                        <div className="mt-2 flex items-center gap-2 text-xs text-slate-500 font-mono">
                          <span className="px-2 py-1 bg-slate-800/50 rounded border border-sky-500/20">MIN: R$ 10.00</span>
                          <span className="px-2 py-1 bg-slate-800/50 rounded border border-sky-500/20">MAX: R$ 10.000</span>
                        </div>
                      </div>
                      <div>
                        <p className="text-xs font-bold text-sky-400 mb-3 uppercase tracking-widest">Valores rápidos</p>
                        <div className="grid grid-cols-4 gap-3">
                          {quickAmounts.map((value) => (
                            <button
                              key={value}
                              type="button"
                              onClick={() => setAmount(value.toString())}
                              disabled={loading}
                              className="py-3 px-2 bg-slate-800 hover:bg-slate-700 border-2 border-sky-500/30 hover:border-sky-400 rounded-lg text-sm font-bold text-white transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                              R$ {value}
                            </button>
                          ))}
                        </div>
                      </div>
                      {error && (
                        <div className="p-4 bg-red-950/70 border border-red-500/50 rounded-xl text-red-400 text-sm">
                          {error}
                        </div>
                      )}
                      {success && (
                        <div className="p-4 bg-green-950/70 border border-green-500/50 rounded-xl text-green-400 text-sm">
                          Saque solicitado com sucesso!
                          {transactionCode && <div className="mt-1 text-xs text-green-300">TX: {transactionCode}</div>}
                        </div>
                      )}
                      <button
                        type="submit"
                        disabled={loading || !amount || parseFloat(amount) < 10}
                        className="w-full py-5 px-6 rounded-xl font-black text-white uppercase tracking-widest bg-gradient-to-r from-sky-600 to-cyan-600 hover:from-sky-500 hover:to-cyan-500 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-sky-500/30 border border-sky-400/30"
                      >
                        {loading ? 'Processando...' : 'Confirmar saque'}
                      </button>
                    </form>
                    <div className="mt-6 p-4 bg-slate-800/50 border border-sky-500/20 rounded-xl">
                      <div className="flex items-start gap-3">
                        <svg className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                        </svg>
                        <div>
                          <p className="text-xs font-bold text-sky-400 uppercase tracking-wider">Transação segura</p>
                          <p className="text-xs text-slate-400 mt-1 font-mono">Criptografia 256-bit</p>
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
    </div>
  );
}
