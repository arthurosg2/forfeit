import { verifySession } from '@/lib/dataAccessLayer';
import { redirect } from 'next/navigation';
import { SessionProvider } from './SessionProvider';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await verifySession();
  if (!session) {
    redirect('/auth/signin');
  }
  
  return (
    <SessionProvider session={session}>
      {children}
    </SessionProvider>
  );
}