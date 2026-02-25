import { getUserWalletAllInfo } from '@/lib/dataAccessLayer'
import { decrypt } from '@/lib/session'
import { cookies } from 'next/headers'
import WalletPage from './wallet'
import { redirect } from 'next/navigation';

export default async function walletSSR() {
  const cookieStore = await cookies();
  const sessionIdCookie = cookieStore.get('session_id');
  if (!sessionIdCookie?.value) return null

  const sessionCookie = sessionIdCookie.value
  const sessionData = await decrypt(sessionCookie)
  if (!sessionData) return redirect('/auth/signin')

  // Chamada direta ao DB, sem fetch
  const walletInfo = await getUserWalletAllInfo(sessionData.userId)

  console.log('Wallet info in SSR:', walletInfo)  
  return <WalletPage walletInfo={walletInfo} />
}

