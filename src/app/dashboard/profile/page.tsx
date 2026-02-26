import { getUserWalletAllInfo } from '@/lib/dataAccessLayer'
import { decrypt } from '@/lib/session'
import { cookies } from 'next/headers'
import ProfilePage from './profile'
import { redirect } from 'next/navigation';
import { getSteamConnect } from '@/lib/dataAccessLayer';

export default async function profileSSR() {
  const cookieStore = await cookies();
  const sessionIdCookie = cookieStore.get('session_id');
  if (!sessionIdCookie?.value) return redirect('/auth/signin')

  const sessionCookie = sessionIdCookie.value
  const sessionData = await decrypt(sessionCookie)
  if (!sessionData) return redirect('/auth/signin')

  const walletInfo = await getUserWalletAllInfo(sessionData.userId)

  const isConnectSteam = await getSteamConnect(sessionData.userId)? true : false;

  return <ProfilePage walletInfo={walletInfo} isConnectSteam={isConnectSteam} />
}
