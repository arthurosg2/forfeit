'use client'

import { useParams } from 'next/navigation'
import BetPageByGame from '@/components/BetPageByGame'

export default function DashboardBetPage() {
  const params = useParams()
  const gameId = (params.game as string) || 'valorant'

  return <BetPageByGame gameId={gameId} basePath="/dashboard" />
}
