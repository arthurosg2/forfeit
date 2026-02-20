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
    throw new Error('useSession must be used within SessionProvider');
  }
  return context;
}
