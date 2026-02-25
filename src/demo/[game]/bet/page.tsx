'use client'

import { useParams } from 'next/navigation'
import BetPageByGame from '../../../../example/BetPageByGame'

export default function DemoBetPage() {
  const params = useParams()
  const gameId = (params.game as string) || 'valorant'

  return <BetPageByGame gameId={gameId} basePath="/demo" />
}
