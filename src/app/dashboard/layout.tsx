import WelcomePopupGate from '@/components/WelcomePopupGate';
import { getCurrentXpAndLevel, getXpRequiredForNextLevel } from '@/lib/dataAccessLayer';
import { Suspense } from 'react';
import { SessionProvider } from './SessionProvider';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';


export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const headersList = await headers();
  
  const session = JSON.parse(headersList.get('x-session')!); // Lê o payload do header

  if (!session || typeof session !== 'object') {
    redirect('/auth/signin');
  }

  const nivelData = await getCurrentXpAndLevel(session.user_id);

  const nextLevelXp = await getXpRequiredForNextLevel(nivelData.current_level + 1);

  return (
    <div className="min-h-screen h-screen w-full max-w-[100vw] overflow-hidden flex">
      <div className="flex-1 min-w-0 min-h-0 w-full flex flex-col overflow-hidden">
        <SessionProvider session={session} nivelData={nivelData} nextLevelXp={nextLevelXp}>
          <Suspense fallback={null}>
            <WelcomePopupGate>{children}</WelcomePopupGate>
          </Suspense>
        </SessionProvider>
      </div>
    </div>
  );
}