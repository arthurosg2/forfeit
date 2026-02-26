import { Suspense } from 'react';
import { verifySession } from '@/lib/dataAccessLayer';
import { redirect } from 'next/navigation';
import { SessionProvider } from './SessionProvider';
import { getXpRequiredForNextLevel } from '@/lib/dataAccessLayer';
import WelcomePopupGate from '@/components/WelcomePopupGate';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await verifySession();
  if (!session) {
    redirect('/auth/signin');
  }

  const nextLevelXp = await getXpRequiredForNextLevel(session.level + 1);

  return (
    <div className="min-h-screen h-screen w-full max-w-[100vw] overflow-hidden flex">
      <SessionProvider session={session} nextLevelXp={nextLevelXp}>
        <Suspense fallback={null}>
          <WelcomePopupGate>{children}</WelcomePopupGate>
        </Suspense>
      </SessionProvider>
    </div>
  );
}