'use client';
import { ReactNode } from 'react';
import {
  FirebaseProvider,
  useFirebase,
  useFirebaseApp,
  useFirestore,
  useAuth,
} from './provider';

export function FirebaseClientProvider({ children }: { children: ReactNode }) {
  const firebase = useFirebase();

  if (!firebase) {
    return <FirebaseProvider>{children}</FirebaseProvider>;
  }

  return <>{children}</>;
}

export { useFirebase, useFirebaseApp, useFirestore, useAuth };
