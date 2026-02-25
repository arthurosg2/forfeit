'use client';

import { createContext, useContext } from 'react';

export const SessionContext = createContext<any>(null);

export function SessionProvider({ 
  session, 
  nextLevelXp,
  children 
}: { 
  session: any; 
  nextLevelXp: number; 
  children: React.ReactNode 
}) {
  // Inclui nextLevelXp no contexto
  const value = nextLevelXp !== undefined ? { ...session, nextLevelXp } : session;
  return (
    <SessionContext.Provider value={value}>
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (!context) {
    return { email: 'player123@email.com', isVerified: false };
  }
  return context;
}
