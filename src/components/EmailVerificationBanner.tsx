'use client'

import { useState } from 'react'
import Link from 'next/link'
import Card from '@/components/ui/Card'
import Button from '@/components/ui/Button'
import Badge from '@/components/ui/Badge'

interface EmailVerificationBannerProps {
  email?: string
  isVerified?: boolean
  onResendEmail?: () => void
  onDismiss?: () => void
  className?: string
}

export default function EmailVerificationBanner({
  email,
  isVerified = false,
  onResendEmail,
  onDismiss,
  className = '',
}: EmailVerificationBannerProps) {
  const [isResending, setIsResending] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  // Se o email estiver verificado, não mostrar o banner
  if (isVerified) return null

  const handleResend = async () => {
    setIsResending(true)
    try {
      await onResendEmail?.()
      setTimeout(() => setIsResending(false), 2000)
    } catch (error) {
      setIsResending(false)
    }
  }

  const handleDismiss = () => {
    setIsDismissed(true)
    onDismiss?.()
  }

  if (isDismissed) return null

  return (
    <Card className={`relative overflow-hidden border-amber-500/30 bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent ${className}`}>
      {/* Accent bar animada */}
      <div className="absolute inset-y-0 left-0 w-2.5 overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(to bottom, rgba(245, 158, 11, 1) 0%, rgba(251, 191, 36, 0.8) 50%, rgba(245, 158, 11, 0.3) 100%)',
            animation: 'liquidFlow 3s ease-in-out infinite',
            filter: 'blur(0.5px)',
            boxShadow: '0 0 10px rgba(252, 211, 77, 0.6), 0 0 20px rgba(252, 211, 77, 0.6)',
          }}
        />
      </div>

      <div className="relative p-5 md:p-6">
        <div className="flex items-start gap-5">
          {/* Ícone */}
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl border-2 border-amber-500/40 bg-amber-500/20 flex items-center justify-center text-3xl shrink-0 shadow-lg shadow-amber-500/20 backdrop-blur-sm">
            ✉️
          </div>

          <div className="min-w-0 flex-1 space-y-3">
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="warning" className="text-xs font-semibold px-2.5 py-1">
                  Verificação Necessária
                </Badge>
              </div>
              <h3 className="text-white font-bold text-lg md:text-xl tracking-tight leading-tight">
                Verifique seu email
              </h3>
            </div>

            <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl">
              {email ? (
                <>
                  Enviamos um email de verificação para <strong className="text-amber-300">{email}</strong>. 
                  Clique no link no email para verificar sua conta e desbloquear todas as funcionalidades.
                </>
              ) : (
                'Verifique seu email para desbloquear todas as funcionalidades da plataforma.'
              )}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                size="sm"
                variant="outline"
                className="border-amber-500/50 text-amber-200 hover:bg-amber-500/15 hover:border-amber-400/60 font-semibold shadow-md hover:shadow-lg transition-all duration-200"
                onClick={handleResend}
                disabled={isResending}
              >
                {isResending ? 'Enviando...' : 'Reenviar Email'}
              </Button>
              <Link href="/dashboard/settings">
                <Button
                  size="sm"
                  variant="ghost"
                  className="text-gray-300 hover:text-white"
                >
                  Alterar Email
                </Button>
              </Link>
            </div>
          </div>

          {/* Botão de fechar */}
          {onDismiss && (
            <button
              type="button"
              onClick={handleDismiss}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800/70 transition-all duration-200 shrink-0"
              aria-label="Fechar"
              title="Fechar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes liquidFlow {
          0% {
            transform: translateY(-20px) scaleY(1.05);
            opacity: 0.85;
          }
          25% {
            transform: translateY(-5px) scaleY(1.1);
            opacity: 1;
          }
          50% {
            transform: translateY(10px) scaleY(1.05);
            opacity: 0.95;
          }
          75% {
            transform: translateY(-5px) scaleY(1.08);
            opacity: 1;
          }
          100% {
            transform: translateY(-20px) scaleY(1.05);
            opacity: 0.85;
          }
        }
      `}</style>
    </Card>
  )
}
