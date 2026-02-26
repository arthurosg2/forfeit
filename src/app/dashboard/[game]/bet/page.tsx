import { getGamesOdds } from '@/lib/dataAccessLayer'
import { decrypt } from '@/lib/session'
import { cookies } from 'next/headers'
import Bet from './bet'
import { redirect } from 'next/navigation';
import { getSteamConnect } from '@/lib/dataAccessLayer';

export default async function walletSSR() {
  const cookieStore = await cookies();
  const sessionIdCookie = cookieStore.get('session_id');
  if (!sessionIdCookie?.value) return redirect('/auth/signin')

  const sessionCookie = sessionIdCookie.value
  const sessionData = await decrypt(sessionCookie)
  if (!sessionData) return redirect('/auth/signin')

  // Chamada direta ao DB, sem fetch
  const gamesOdds = await getGamesOdds()

  const cs2odds = gamesOdds.filter(games => games.game === 'CounterStrike2');

  const valorantOdds = gamesOdds.filter(games => games.game === 'Valorant');

  const lolOdds = gamesOdds.filter(games => games.game === 'LeagueOfLegends');

  const isConnectSteam = await getSteamConnect(sessionData.userId)? true : false;

  return <Bet cs2odds={cs2odds} valorantOdds={valorantOdds} lolOdds={lolOdds} isConnectSteam={isConnectSteam} />
}
