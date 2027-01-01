'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useMemo, useRef, useState } from 'react'

import Card from '@/components/ui/Card'

export type AnnouncementVariant = 'default' | 'info' | 'success' | 'warning' | 'danger'

export interface AnnouncementItem {
  id: string
  title?: string
  message?: string
  icon?: string
  image?: string
  /** Posição de referência para recorte da imagem: 'center' | 'top' | 'bottom' */
  imageAnchor?: 'center' | 'top' | 'bottom'
  badge?: string
  variant?: AnnouncementVariant
  cta?: { label: string; href: string }
  /** Rótulo curto na sidebar (ex: "Free entry", "G-Loot", "Shop") */
  sidebarLabel?: string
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

const TICK_MS = 50

export default function AnnouncementBanner({
  items,
  className = '',
  rotate = true,
  rotateMs = 5000,
  pauseOnHover = true,
  dismissible = false,
  persistDismiss = false,
}: AnnouncementBannerProps) {
  const [mounted, setMounted] = useState(false)
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set())
  const [activeIndex, setActiveIndex] = useState(0)
  const [progress, setProgress] = useState(0)
  const [paused, setPaused] = useState(false)
  const [isHovering, setIsHovering] = useState(false)
  const startTimeRef = useRef<number>(Date.now())
  const progressRef = useRef(0)

  useEffect(() => {
    setMounted(true)
  }, [])

  const visibleItems = useMemo(() => {
    if (!persistDismiss) return items
    return items.filter((it) => !dismissedIds.has(it.id))
  }, [dismissedIds, items, persistDismiss])

  useEffect(() => {
    if (activeIndex > Math.max(0, visibleItems.length - 1)) setActiveIndex(0)
  }, [activeIndex, visibleItems.length])

  // Barra verde: preenche ao longo do tempo e ao 100% muda para o próximo banner
  useEffect(() => {
    if (!rotate || visibleItems.length <= 1) return
    if (paused) return

    startTimeRef.current = Date.now()
    progressRef.current = 0
    setProgress(0)

    const id = window.setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current
      const p = Math.min(100, (elapsed / rotateMs) * 100)
      progressRef.current = p
      setProgress(p)
      if (p >= 100) {
        setActiveIndex((idx) => (idx + 1) % visibleItems.length)
        startTimeRef.current = Date.now()
        setProgress(0)
        progressRef.current = 0
      }
    }, TICK_MS)

    return () => window.clearInterval(id)
  }, [paused, rotate, rotateMs, visibleItems.length, activeIndex])

  if (!items.length) return null
  if (persistDismiss && !mounted) return null
  if (!visibleItems.length) return null

  const item = visibleItems[activeIndex]
  const imageAnchor = (item.imageAnchor ?? 'center') as 'center' | 'top' | 'bottom'
  const anchorClass = imageAnchor === 'top' ? 'object-top' : imageAnchor === 'bottom' ? 'object-bottom' : 'object-center'
  const objectPosition = imageAnchor === 'top' ? 'center top' : imageAnchor === 'bottom' ? 'center bottom' : 'center center'
  const headline = item.title ?? 'Anúncio'
  const body = item.message
  const cta = item.cta
  const sidebarTitle = item.sidebarLabel ?? item.title ?? ''

  return (
    <div className={className}>
      <div
        onMouseEnter={() => {
          setIsHovering(true)
          if (pauseOnHover) setPaused(true)
        }}
        onMouseLeave={() => {
          setIsHovering(false)
          if (pauseOnHover) setPaused(false)
        }}
      >
        <Card
          className={`relative overflow-hidden border-slate-700/60 transition-all duration-300 ${
            isHovering || paused ? 'ring-2 ring-emerald-500/40' : ''
          }`}
          hover={false}
        >
          {/* Imagem de fundo cobrindo o card inteiro */}
          {item.image ? (
            <>
              <div className="absolute inset-0 overflow-hidden">
                <Image
                  src={item.image}
                  alt=""
                  fill
                  className={`object-cover ${anchorClass} w-full h-full`}
                  sizes="(max-width: 768px) 100vw, 1200px"
                  quality={85}
                  priority={activeIndex === 0}
                  style={{ objectPosition: objectPosition }}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-br from-slate-950/85 via-slate-950/60 to-slate-950/90" />
              <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-transparent to-slate-950/80" />
            </>
          ) : (
            <>
              <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-indigo-950/80 to-slate-900" />
              <div className="absolute inset-0 flex items-center justify-center text-5xl opacity-40">
                {item.icon ?? '🎮'}
              </div>
            </>
          )}

          <div className="relative flex min-h-[140px] md:min-h-[160px] z-10">
            {/* Centro: headline, texto e botão */}
            <div className="flex-1 flex flex-col justify-center px-4 sm:px-6 py-3 min-w-0">
              <h2 className="text-base md:text-lg font-bold text-white mb-0.5 leading-tight">
                {headline}
              </h2>
              {body && (
                <p className="text-xs md:text-sm text-gray-300 mb-2 line-clamp-2 max-w-md">
                  {body}
                </p>
              )}
              {cta && (
                <Link
                  href={cta.href}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-md bg-emerald-500 hover:bg-emerald-400 text-white font-semibold text-xs md:text-sm transition-colors w-fit"
                >
                  {cta.label}
                </Link>
              )}
            </div>

            {/* Direita: sidebar com lista e barrinha verde no ativo */}
            {visibleItems.length > 0 && (
              <div className="w-40 md:w-48 flex-shrink-0 border-l border-white/10 flex flex-col py-1.5 pr-0">
                {visibleItems.map((it, i) => {
                  const isActive = i === activeIndex
                  const label = it.sidebarLabel ?? it.title ?? ''
                  const sub = it.message ? it.message.slice(0, 28) + (it.message.length > 28 ? '...' : '') : ''
                  return (
                    <button
                      key={it.id}
                      type="button"
                      onClick={() => {
                        setActiveIndex(i)
                        setProgress(0)
                        startTimeRef.current = Date.now()
                      }}
                      className={`relative flex flex-col items-stretch text-left py-1.5 pl-2.5 pr-2 rounded-l transition-colors ${
                        isActive ? 'bg-black/30' : 'hover:bg-black/20'
                      }`}
                    >
                      <span className={`text-[11px] md:text-xs font-medium ${isActive ? 'text-emerald-400' : 'text-gray-400'}`}>
                        {label || 'Anúncio'}
                      </span>
                      {sub && (
                        <span className="text-[10px] md:text-xs text-gray-400 truncate mt-0.5">
                          {sub}
                        </span>
                      )}
                      {/* Barrinha verde que enche e troca o banner */}
                      {isActive && (
                        <div
                          className="absolute right-0 top-0 bottom-0 w-1 bg-slate-700 rounded-l overflow-hidden"
                          aria-hidden
                        >
                          <div
                            className="absolute bottom-0 left-0 right-0 bg-emerald-500 transition-none"
                            style={{ height: `${progress}%` }}
                          />
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
