import { getGamesOdds } from '@/lib/dataAccessLayer'
import { decrypt } from '@/lib/session'
import { cookies } from 'next/headers'
import Bet from './bet'
import { redirect } from 'next/navigation';
import { getSteamConnect } from '@/lib/dataAccessLayer';
import { headers } from 'next/headers';

export default async function walletSSR() {
  const headersList = await headers();
    
  const session = JSON.parse(headersList.get('x-session')!); // Lê o payload do header

  if (!session || typeof session !== 'object') {
    redirect('/auth/signin');
  }

  // Chamada direta ao DB, sem fetch
  const gamesOdds = await getGamesOdds()

  const cs2odds = gamesOdds.filter(games => games.game === 'CounterStrike2');

  const valorantOdds = gamesOdds.filter(games => games.game === 'Valorant');

  const lolOdds = gamesOdds.filter(games => games.game === 'LeagueOfLegends');

  const isConnectSteam = await getSteamConnect(session.user_id)? true : false;

  return <Bet cs2odds={cs2odds} valorantOdds={valorantOdds} lolOdds={lolOdds} isConnectSteam={isConnectSteam} />
}
