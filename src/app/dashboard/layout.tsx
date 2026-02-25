import { Suspense } from 'react';
import { verifySession } from '@/lib/dataAccessLayer';
import { redirect } from 'next/navigation';
import { SessionProvider } from './SessionProvider';
import WelcomePopupGate from '@/components/WelcomePopupGate';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await verifySession();
  if (!session) {
    redirect('/auth/signin');
  }
  
  return (
    <div className="h-screen w-full overflow-hidden flex">
      <SessionProvider session={session}>
        <Suspense fallback={null}>
          <WelcomePopupGate>{children}</WelcomePopupGate>
        </Suspense>
      </SessionProvider>
    </div>
  );
}