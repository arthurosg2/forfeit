'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'

import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Card from '@/components/ui/Card'

export type AnnouncementVariant = 'default' | 'info' | 'success' | 'warning' | 'danger'

export interface AnnouncementItem {
  id: string
  title: string
  message?: string
  icon?: string // Fallback para emoji se não tiver imagem
  image?: string // URL da imagem
  badge?: string
  variant?: AnnouncementVariant
  cta?: {
    label: string
    href: string
  }
}

interface AnnouncementBannerProps {
  items: AnnouncementItem[]
  className?: string
  rotate?: boolean
  rotateMs?: number
  pauseOnHover?: boolean
  dismissible?: boolean
  persistDismiss?: boolean
  storageKeyPrefix?: string
}

function getGradientColors(variant: AnnouncementVariant) {
  switch (variant) {
    case 'success':
      return {
        start: 'rgba(16, 185, 129, 1)',
        middle: 'rgba(52, 211, 153, 0.8)',
        end: 'rgba(16, 185, 129, 0.3)',
        glow: 'rgba(110, 231, 183, 0.6)',
      }
    case 'warning':
      return {
        start: 'rgba(245, 158, 11, 1)',
        middle: 'rgba(251, 191, 36, 0.8)',
        end: 'rgba(245, 158, 11, 0.3)',
        glow: 'rgba(252, 211, 77, 0.6)',
      }
    case 'danger':
      return {
        start: 'rgba(239, 68, 68, 1)',
        middle: 'rgba(248, 113, 113, 0.8)',
        end: 'rgba(239, 68, 68, 0.3)',
        glow: 'rgba(252, 165, 165, 0.6)',
      }
    case 'info':
      return {
        start: 'rgba(14, 165, 233, 1)',
        middle: 'rgba(56, 189, 248, 0.8)',
        end: 'rgba(14, 165, 233, 0.3)',
        glow: 'rgba(125, 211, 252, 0.6)',
      }
    default:
      return {
        start: 'rgba(71, 85, 105, 1)',
        middle: 'rgba(100, 116, 139, 0.8)',
        end: 'rgba(71, 85, 105, 0.3)',
        glow: 'rgba(148, 163, 184, 0.6)',
      }
  }
}

function variantClasses(variant: AnnouncementVariant) {
  switch (variant) {
    case 'success':
      return {
        bar: 'from-emerald-500 via-emerald-400/50 to-transparent',
        iconBg: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300 shadow-emerald-500/20',
        badgeVariant: 'success' as const,
        ctaVariant: 'outline' as const,
        ctaClass: 'border-emerald-500/50 text-emerald-200 hover:bg-emerald-500/15 hover:border-emerald-400/60',
      }
    case 'warning':
      return {
        bar: 'from-amber-500 via-amber-400/50 to-transparent',
        iconBg: 'bg-amber-500/20 border-amber-500/40 text-amber-300 shadow-amber-500/20',
        badgeVariant: 'warning' as const,
        ctaVariant: 'outline' as const,
        ctaClass: 'border-amber-500/50 text-amber-200 hover:bg-amber-500/15 hover:border-amber-400/60',
      }
    case 'danger':
      return {
        bar: 'from-red-500 via-red-400/50 to-transparent',
        iconBg: 'bg-red-500/20 border-red-500/40 text-red-300 shadow-red-500/20',
        badgeVariant: 'danger' as const,
        ctaVariant: 'outline' as const,
        ctaClass: 'border-red-500/50 text-red-200 hover:bg-red-500/15 hover:border-red-400/60',
      }
    case 'info':
      return {
        bar: 'from-sky-500 via-cyan-400/50 to-transparent',
        iconBg: 'bg-sky-500/20 border-sky-500/40 text-sky-300 shadow-sky-500/20',
        badgeVariant: 'info' as const,
        ctaVariant: 'outline' as const,
        ctaClass: 'border-sky-500/50 text-sky-200 hover:bg-sky-500/15 hover:border-sky-400/60',
      }
    default:
      return {
        bar: 'from-slate-600 via-slate-500/50 to-transparent',
        iconBg: 'bg-slate-700/30 border-slate-600/50 text-gray-300 shadow-slate-500/10',
        badgeVariant: 'default' as const,
        ctaVariant: 'outline' as const,
        ctaClass: 'border-slate-500/50 text-gray-200 hover:bg-slate-700/40 hover:border-slate-400/60',
      }
  }
}

export default function AnnouncementBanner({
  items,
  className = '',
  rotate = true,
  rotateMs = 5000,
  pauseOnHover = true,
  dismissible = true,
  persistDismiss = true,
  storageKeyPrefix = 'forfeit:announcement:dismissed',
}: AnnouncementBannerProps) {
  const [mounted, setMounted] = useState(false)
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set())
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [isTransitioning, setIsTransitioning] = useState(false)

  useEffect(() => {
    setMounted(true)
    if (!persistDismiss) return

    try {
      const next = new Set<string>()
      for (const it of items) {
        const key = `${storageKeyPrefix}:${it.id}`
        if (window.localStorage.getItem(key) === '1') next.add(it.id)
      }
      setDismissedIds(next)
    } catch {
      // ignore storage errors
    }
  }, [items, persistDismiss, storageKeyPrefix])

  const visibleItems = useMemo(() => {
    if (!persistDismiss) return items
    return items.filter((it) => !dismissedIds.has(it.id))
  }, [dismissedIds, items, persistDismiss])

  useEffect(() => {
    if (activeIndex > Math.max(0, visibleItems.length - 1)) setActiveIndex(0)
  }, [activeIndex, visibleItems.length])

  useEffect(() => {
    if (!rotate) return
    if (visibleItems.length <= 1) return
    if (paused) return

    const id = window.setInterval(() => {
      setIsTransitioning(true)
      setTimeout(() => {
        setActiveIndex((idx) => (idx + 1) % visibleItems.length)
        setIsTransitioning(false)
      }, 300)
    }, rotateMs)

    return () => window.clearInterval(id)
  }, [paused, rotate, rotateMs, visibleItems.length])

  if (!items.length) return null
  if (persistDismiss && !mounted) return null
  if (!visibleItems.length) return null

  const item = visibleItems[activeIndex]
  const v = variantClasses(item.variant ?? 'info')

  const dismissCurrent = () => {
    const id = item.id
    setDismissedIds((prev) => {
      const next = new Set(prev)
      next.add(id)
      return next
    })

    if (persistDismiss) {
      try {
        window.localStorage.setItem(`${storageKeyPrefix}:${id}`, '1')
      } catch {
        // ignore storage errors
      }
    }
  }

  const showControls = visibleItems.length > 1

  return (
    <Card
      className={`relative overflow-hidden border-slate-800/60 shadow-lg shadow-slate-900/50 ${className}`}
      hover={false}
    >
      {/* Accent bar animada com efeito líquido */}
      <div className="absolute inset-y-0 left-0 w-2.5 overflow-hidden">
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, 
              ${getGradientColors(item.variant ?? 'info').start} 0%,
              ${getGradientColors(item.variant ?? 'info').middle} 50%,
              ${getGradientColors(item.variant ?? 'info').end} 100%)`,
            animation: 'liquidFlow 3s ease-in-out infinite',
            filter: 'blur(0.5px)',
            boxShadow: `0 0 10px ${getGradientColors(item.variant ?? 'info').glow}, 0 0 20px ${getGradientColors(item.variant ?? 'info').glow}`,
          }}
        />
        {/* Brilho adicional para efeito líquido */}
        <div 
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to bottom, 
              transparent 0%,
              ${getGradientColors(item.variant ?? 'info').glow} 30%,
              ${getGradientColors(item.variant ?? 'info').glow} 70%,
              transparent 100%)`,
            animation: 'liquidGlow 2.5s ease-in-out infinite',
            animationDelay: '0.5s',
            filter: 'blur(1px)',
          }}
        />
        
        {/* Gotas caindo - diferentes tamanhos e velocidades */}
        {[...Array(5)].map((_, i) => {
          const size = 3 + i * 1.5
          const speed = 2.5 + i * 0.4
          const delay = i * 0.6
          const position = i % 3 === 0 ? '5%' : i % 3 === 1 ? '45%' : '85%'
          const sway = i % 2 === 0 ? '1px' : '-1px'
          
          return (
            <div
              key={i}
              className="absolute rounded-full"
              style={{
                width: `${size}px`,
                height: `${size * 1.5}px`,
                background: `radial-gradient(ellipse at center, ${getGradientColors(item.variant ?? 'info').glow} 0%, ${getGradientColors(item.variant ?? 'info').start} 100%)`,
                boxShadow: `0 0 ${size * 1.5}px ${getGradientColors(item.variant ?? 'info').glow}, inset 0 0 ${size}px ${getGradientColors(item.variant ?? 'info').glow}`,
                animation: `dropFall${i} ${speed}s linear infinite`,
                animationDelay: `${delay}s`,
                left: position,
                opacity: 0.9,
                filter: 'blur(0.3px)',
              }}
            />
          )
        })}
        
        {/* Gotas pequenas que se formam no topo */}
        {[...Array(3)].map((_, i) => (
          <div
            key={`top-${i}`}
            className="absolute top-0 rounded-full"
            style={{
              width: `${2 + i}px`,
              height: `${3 + i * 1.5}px`,
              background: getGradientColors(item.variant ?? 'info').glow,
              boxShadow: `0 0 ${3 + i}px ${getGradientColors(item.variant ?? 'info').glow}`,
              animation: `dropForm ${2 + i * 0.3}s ease-out infinite`,
              animationDelay: `${i * 1.2}s`,
              left: `${20 + i * 30}%`,
              opacity: 0.7,
            }}
          />
        ))}
      </div>
      
      {/* Background gradient sutil */}
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900/40 via-transparent to-transparent opacity-50 pointer-events-none" />
      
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
        @keyframes liquidGlow {
          0% {
            opacity: 0.3;
            transform: translateY(-30px) scaleY(1.2);
          }
          33% {
            opacity: 0.7;
            transform: translateY(0px) scaleY(1);
          }
          66% {
            opacity: 0.8;
            transform: translateY(20px) scaleY(0.9);
          }
          100% {
            opacity: 0.3;
            transform: translateY(-30px) scaleY(1.2);
          }
        }
        @keyframes dropFall0 {
          0% { top: -15px; opacity: 0; transform: scale(0.5) translateX(0); }
          5% { opacity: 1; transform: scale(1) translateX(0); }
          50% { transform: scale(1.1) translateX(1px); }
          95% { opacity: 1; transform: scale(0.9) translateX(0); }
          100% { top: 100%; opacity: 0; transform: scale(0.3) translateX(0); }
        }
        @keyframes dropFall1 {
          0% { top: -15px; opacity: 0; transform: scale(0.5) translateX(0); }
          5% { opacity: 1; transform: scale(1) translateX(0); }
          50% { transform: scale(1.1) translateX(-1px); }
          95% { opacity: 1; transform: scale(0.9) translateX(0); }
          100% { top: 100%; opacity: 0; transform: scale(0.3) translateX(0); }
        }
        @keyframes dropFall2 {
          0% { top: -15px; opacity: 0; transform: scale(0.5) translateX(0); }
          5% { opacity: 1; transform: scale(1) translateX(0); }
          50% { transform: scale(1.1) translateX(1px); }
          95% { opacity: 1; transform: scale(0.9) translateX(0); }
          100% { top: 100%; opacity: 0; transform: scale(0.3) translateX(0); }
        }
        @keyframes dropFall3 {
          0% { top: -15px; opacity: 0; transform: scale(0.5) translateX(0); }
          5% { opacity: 1; transform: scale(1) translateX(0); }
          50% { transform: scale(1.1) translateX(-1px); }
          95% { opacity: 1; transform: scale(0.9) translateX(0); }
          100% { top: 100%; opacity: 0; transform: scale(0.3) translateX(0); }
        }
        @keyframes dropFall4 {
          0% { top: -15px; opacity: 0; transform: scale(0.5) translateX(0); }
          5% { opacity: 1; transform: scale(1) translateX(0); }
          50% { transform: scale(1.1) translateX(1px); }
          95% { opacity: 1; transform: scale(0.9) translateX(0); }
          100% { top: 100%; opacity: 0; transform: scale(0.3) translateX(0); }
        }
        @keyframes dropForm {
          0% {
            top: 0;
            opacity: 0;
            transform: scale(0);
          }
          30% {
            opacity: 1;
            transform: scale(1.2);
          }
          60% {
            opacity: 0.8;
            transform: scale(1);
          }
          100% {
            top: 8px;
            opacity: 0;
            transform: scale(0.8);
          }
        }
      `}</style>
      
      <div
        className={`relative p-5 md:p-6 transition-opacity duration-300 ${
          isTransitioning ? 'opacity-70' : 'opacity-100'
        }`}
        onMouseEnter={() => pauseOnHover && setPaused(true)}
        onMouseLeave={() => pauseOnHover && setPaused(false)}
      >
        <div className="flex items-start gap-5">
          {/* Imagem ou ícone fallback */}
          {item.image ? (
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl border-2 border-slate-700/50 overflow-hidden shrink-0 shadow-lg bg-slate-800/50 backdrop-blur-sm relative">
              <Image
                src={item.image}
                alt={item.title}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 64px, 80px"
              />
            </div>
          ) : (
            <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl border-2 flex items-center justify-center text-2xl md:text-3xl shrink-0 shadow-lg ${v.iconBg} backdrop-blur-sm`}>
              <span aria-hidden="true">{item.icon ?? '✨'}</span>
            </div>
          )}

          <div className="min-w-0 flex-1 space-y-3">
            {/* Header com badge e título */}
            <div className="flex flex-col gap-2">
              <div className="flex flex-wrap items-center gap-2.5">
                {item.badge && (
                  <Badge variant={v.badgeVariant} className="text-xs font-semibold px-2.5 py-1">
                    {item.badge}
                  </Badge>
                )}
              </div>
              <h3 className="text-white font-bold text-lg md:text-xl tracking-tight leading-tight">
                {item.title}
              </h3>
            </div>

            {/* Mensagem com melhor tipografia */}
            {item.message && (
              <p className="text-gray-300 text-sm md:text-base leading-relaxed max-w-2xl">
                {item.message}
              </p>
            )}

            {/* Footer com CTA e controles */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {item.cta && (
                <Link href={item.cta.href} className="inline-block">
                  <Button
                    size="sm"
                    variant={v.ctaVariant}
                    className={`${v.ctaClass} font-semibold shadow-md hover:shadow-lg transition-all duration-200`}
                  >
                    {item.cta.label}
                    <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Button>
                </Link>
              )}

              {showControls && (
                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    className="p-1.5 rounded-lg border border-slate-700/50 bg-slate-800/30 text-gray-300 hover:text-white hover:bg-slate-700/50 hover:border-slate-600 transition-all duration-200"
                    onClick={() =>
                      setActiveIndex((idx) => (idx - 1 + visibleItems.length) % visibleItems.length)
                    }
                    aria-label="Anúncio anterior"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <div className="flex items-center gap-1.5">
                    {visibleItems.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`h-2 rounded-full transition-all duration-300 ${
                          i === activeIndex 
                            ? 'w-8 bg-gradient-to-r from-sky-400 to-cyan-400 shadow-sm shadow-sky-500/50' 
                            : 'w-2 bg-slate-700/60 hover:bg-slate-600'
                        }`}
                        aria-label={`Ir para anúncio ${i + 1}`}
                        onClick={() => setActiveIndex(i)}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="p-1.5 rounded-lg border border-slate-700/50 bg-slate-800/30 text-gray-300 hover:text-white hover:bg-slate-700/50 hover:border-slate-600 transition-all duration-200"
                    onClick={() => setActiveIndex((idx) => (idx + 1) % visibleItems.length)}
                    aria-label="Próximo anúncio"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Botão de fechar mais discreto */}
          {dismissible && (
            <button
              type="button"
              onClick={dismissCurrent}
              className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-slate-800/70 transition-all duration-200 shrink-0"
              aria-label="Fechar anúncio"
              title="Fechar"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>
    </Card>
  )
}

