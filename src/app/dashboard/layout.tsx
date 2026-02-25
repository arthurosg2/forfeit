import { verifySession } from '@/lib/dataAccessLayer';
import { redirect } from 'next/navigation';
import { SessionProvider } from './SessionProvider';
import { getXpRequiredForNextLevel} from '@/lib/dataAccessLayer';
import "@/global";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await verifySession();
  if (!session) {
    redirect('/auth/signin');
  }
  
  const nextLevelXp = await getXpRequiredForNextLevel(session.level + 1);
  
  return (
    <SessionProvider session={session} nextLevelXp={nextLevelXp}>
      {children}
    </SessionProvider>
  );
}