import { getGamesOdds } from '@/lib/dataAccessLayer'
import { decrypt } from '@/lib/session'
import { cookies } from 'next/headers'
import Bet from './bet'

export default async function walletSSR() {
  // Chamada direta ao DB, sem fetch
  const gamesOdds = await getGamesOdds()

  const cs2odds = gamesOdds.filter(odd => odd.game === 'CounterStrike2');

  const valorantOdds = gamesOdds.filter(odd => odd.game === 'Valorant');

  const lolOdds = gamesOdds.filter(odd => odd.game === 'LeagueOfLegends');

  console.log('Wallet info in SSR:', gamesOdds)  
  return <Bet cs2odds={cs2odds} valorantOdds={valorantOdds} lolOdds={lolOdds} />
}

