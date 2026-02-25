import { getGamesOdds } from '@/lib/dataAccessLayer'
import Bet from './bet'

export default async function walletSSR() {
  // Chamada direta ao DB, sem fetch
  const gamesOdds = await getGamesOdds()

  const cs2odds = gamesOdds.filter(games => games.game === 'CounterStrike2');

  const valorantOdds = gamesOdds.filter(games => games.game === 'Valorant');

  const lolOdds = gamesOdds.filter(games => games.game === 'LeagueOfLegends');

  console.log('Wallet info in SSR:', gamesOdds)  
  return <Bet cs2odds={cs2odds} valorantOdds={valorantOdds} lolOdds={lolOdds} />
}

