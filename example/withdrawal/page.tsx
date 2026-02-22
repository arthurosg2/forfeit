'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function WithdrawalPage() {
  const router = useRouter();
  useEffect(() => {
    router.replace('/dashboard/withdraw');
  }, [router]);
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center">
      <p className="text-gray-400">Redirecionando para o painel...</p>
    </div>
  );
}
