import { getUserWalletAllInfo } from '@/lib/dataAccessLayer'

import WalletPage from './wallet'
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

export default async function walletSSR() {
  const headersList = await headers();
      
  const session = JSON.parse(headersList.get('x-session')!); // Lê o payload do header

  if (!session || typeof session !== 'object') {
    redirect('/auth/signin');
  }
  

  // Chamada direta ao DB, sem fetch
  const walletInfo = await getUserWalletAllInfo(session.user_id)

  console.log('Wallet info in SSR:', walletInfo)  
  return <WalletPage walletInfo={walletInfo} />
}

