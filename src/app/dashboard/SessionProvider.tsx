'use client';

import { createContext, useContext } from 'react';

export const SessionContext = createContext<any>(null);

export function SessionProvider({ 
  session, 
  children 
}: { 
  session: any; 
  children: React.ReactNode 
}) {
  return (
    <SessionContext.Provider value={session}>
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
