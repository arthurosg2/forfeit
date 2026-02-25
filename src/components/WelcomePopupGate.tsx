'use client'

import { useSearchParams, useRouter, usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { useSession } from '@/app/dashboard/SessionProvider'
import WelcomePopup from './WelcomePopup'

export default function WelcomePopupGate({ children }: { children: React.ReactNode }) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const pathname = usePathname()
  const session = useSession()
  const [show, setShow] = useState(false)

  const isWelcome = searchParams.get('welcome') === '1'

  useEffect(() => {
    if (isWelcome) setShow(true)
  }, [isWelcome])

  const onClose = useCallback(() => {
    setShow(false)
    const base = pathname || '/dashboard'
    router.replace(base, { scroll: false })
  }, [router, pathname])

  return (
    <>
      {children}
      {show && (
        <WelcomePopup
          onClose={onClose}
          userName={session?.fullName ?? session?.userName ?? undefined}
        />
      )}
    </>
  )
}
