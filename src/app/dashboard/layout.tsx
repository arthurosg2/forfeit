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
      <div className="flex-1 min-w-0 min-h-0 w-full flex flex-col overflow-hidden">
        <SessionProvider session={session} nextLevelXp={nextLevelXp}>
          <Suspense fallback={null}>
            <WelcomePopupGate>{children}</WelcomePopupGate>
          </Suspense>
        </SessionProvider>
      </div>
    </div>
  );
}