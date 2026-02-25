import { SessionProvider } from '@/app/dashboard/SessionProvider'

const MOCK_SESSION = {
  userId: 0,
  email: 'player123@email.com',
  fullName: 'Jogador Demo',
  userName: 'Jogador',
  discriminator: '#0001',
  isVerified: false,
  createdAt: new Date('2024-01-15'),
}

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen w-full overflow-hidden flex">
      <SessionProvider session={MOCK_SESSION}>
        {children}
      </SessionProvider>
    </div>
  )
}
