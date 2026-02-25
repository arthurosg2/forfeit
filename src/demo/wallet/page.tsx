'use client'

import WalletPage from '@/app/dashboard/wallet/wallet'

export default function DemoWalletPage() {
  // Rota de demo: usa o componente de UI da carteira (sem dados SSR do dashboard)
  return <WalletPage walletInfo={null} />
}
