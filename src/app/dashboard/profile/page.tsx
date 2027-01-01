import { getUserWalletAllInfo } from '@/lib/dataAccessLayer'
import ProfilePage from './profile'
import { redirect } from 'next/navigation';
import { getSteamConnect } from '@/lib/dataAccessLayer';
import { headers } from 'next/headers';

export default async function profileSSR() {
  const headersList = await headers();
    
  const session = JSON.parse(headersList.get('x-session')!); // Lê o payload do header

  if (!session || typeof session !== 'object') {
    redirect('/auth/signin');
  }
  

  const walletInfo = await getUserWalletAllInfo(session.user_id)

  const isConnectSteam = await getSteamConnect(session.user_id) ? true : false;

  return <ProfilePage walletInfo={walletInfo} isConnectSteam={isConnectSteam} />
}
