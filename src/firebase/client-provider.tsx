'use client';
import { ReactNode } from 'react';
import { FirebaseProvider } from './provider';

// Re-export hooks for convenience
export { useFirebase, useFirebaseApp, useFirestore, useAuth, useMemoFirebase } from './provider';

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  return <FirebaseProvider>{children}</FirebaseProvider>;
}
