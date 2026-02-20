'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useMemo, useState } from 'react'

import Card from '@/components/ui/Card'

export type AnnouncementVariant = 'default' | 'info' | 'success' | 'warning' | 'danger'

export interface AnnouncementItem {
  id: string
  title?: string
  message?: string
  icon?: string
  image?: string
  badge?: string
  variant?: AnnouncementVariant
  cta?: { label: string; href: string }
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

export default function AnnouncementBanner({
  items,
  className = '',
  rotate = true,
  rotateMs = 2500,
  pauseOnHover = true,
  dismissible = false,
  persistDismiss = false,
}: AnnouncementBannerProps) {
  const [mounted, setMounted] = useState(false)
  const [dismissedIds, setDismissedIds] = useState<Set<string>>(new Set())
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const [isHovering, setIsHovering] = useState(false)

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

  useEffect(() => {
    if (!rotate) return
    if (visibleItems.length <= 1) return
    if (paused) return

    const id = window.setInterval(() => {
      setActiveIndex((idx) => (idx + 1) % visibleItems.length)
    }, rotateMs)

    return () => window.clearInterval(id)
  }, [paused, rotate, rotateMs, visibleItems.length])

  if (!items.length) return null
  if (persistDismiss && !mounted) return null
  if (!visibleItems.length) return null

  const item = visibleItems[activeIndex]

  return (
    <div className={className}>
      <Link href="/dashboard" className="block group">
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
          className={`relative overflow-hidden border-slate-800/60 transition-all duration-300 ${
            isHovering || paused ? 'brightness-125 shadow-xl shadow-sky-500/30 ring-2 ring-sky-500/50' : 'brightness-90 hover:brightness-110'
          }`}
          hover={false}
        >
          <div className="relative aspect-[3/1] min-h-[120px] md:min-h-[140px]">
            {item.image ? (
              <Image
                src={item.image}
                alt={item.title ?? 'Banner'}
                fill
                className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                sizes="100vw"
                quality={90}
                priority={activeIndex === 0}
              />
            ) : (
              <div className="absolute inset-0 bg-gradient-to-r from-sky-900 to-cyan-900 flex items-center justify-center text-4xl">
                {item.icon ?? '✨'}
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/40 via-transparent to-slate-950/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
          </div>

          {visibleItems.length > 1 && (
            <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
              {visibleItems.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === activeIndex ? 'w-6 bg-sky-400' : 'w-1.5 bg-white/40 hover:bg-white/60'
                  }`}
                  aria-label={`Slide ${i + 1}`}
                  onClick={(e) => {
                    e.preventDefault()
                    setActiveIndex(i)
                  }}
                />
              ))}
            </div>
          )}
        </Card>
        </div>
      </Link>
    </div>
  )
}
