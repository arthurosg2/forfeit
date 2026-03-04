import { verifySession } from '@/lib/dataAccessLayer'
import { getXpRequiredForNextLevel } from '@/lib/dataAccessLayer'
import { SessionProvider } from '../dashboard/SessionProvider'

export default async function GamesLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await verifySession()
  const sessionData = session && typeof session === 'object' ? session : null
  const nextLevelXp = sessionData ? await getXpRequiredForNextLevel(sessionData.level + 1) : 0

  return (
    <SessionProvider session={sessionData ?? {}} nextLevelXp={nextLevelXp}>
      {children}
    </SessionProvider>
  )
}
