'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import Button from './ui/Button'

interface WelcomePopupProps {
  onClose: () => void
  userName?: string
}

export default function WelcomePopup({ onClose, userName }: WelcomePopupProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = ''
    }
  }, [onClose])

  const displayName = userName?.split(' ')[0] || 'jogador'

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden
      />

      {/* Modal */}
      <div className="relative w-full max-w-lg rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl shadow-black/50 overflow-hidden">
        {/* Top accent */}
        <div className="h-1 bg-gradient-to-r from-sky-500 via-cyan-400 to-sky-500" />

        <div className="p-8">
          {/* Icon + title */}
          <div className="flex flex-col items-center text-center mb-6">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sky-500/20 to-cyan-500/20 border border-sky-500/30 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden>
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h2 id="welcome-title" className="text-2xl font-bold text-white mb-1">
              Conta criada com sucesso
            </h2>
            <p className="text-slate-400">
              Olá, <span className="text-sky-400 font-medium">{displayName}</span>! Bem-vindo à plataforma.
            </p>
          </div>

          {/* Credibility copy */}
          <div className="space-y-4 mb-8">
            <p className="text-slate-300 text-center text-sm leading-relaxed">
              Sua conta está ativa e segura. Você já pode depositar, apostar nos seus jogos favoritos e sacar quando quiser.
            </p>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span>Pagamentos e saques com segurança e transparência</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span>Suporte disponível para você quando precisar</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-sky-500/20 flex items-center justify-center">
                  <svg className="w-3.5 h-3.5 text-sky-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span>Confira seu e-mail para validar sua conta e ganhar acesso completo</span>
              </li>
            </ul>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={onClose}
              className="flex-1 bg-gradient-to-r from-sky-500 to-cyan-500 hover:from-sky-400 hover:to-cyan-400 text-white font-semibold"
            >
              Explorar o dashboard
            </Button>
            <Link href="/dashboard/deposit" onClick={onClose} className="flex-1">
              <Button variant="outline" className="w-full border-slate-600 text-slate-300 hover:bg-slate-800 hover:border-sky-500/50">
                Fazer primeiro depósito
              </Button>
            </Link>
          </div>

          <p className="mt-4 text-center text-xs text-slate-500">
            Dúvidas? Acesse{' '}
            <Link href="/how-it-works" onClick={onClose} className="text-sky-400 hover:text-sky-300">
              Como funciona
            </Link>{' '}
            ou entre em contato com o suporte.
          </p>
        </div>
      </div>
    </div>
  )
}
