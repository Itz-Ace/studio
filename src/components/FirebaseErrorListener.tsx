'use client';
import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { useToast } from '@/hooks/use-toast';

export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handleError = (error: FirestorePermissionError) => {
      console.error('Firestore Permission Error:', error.context);
      toast({
        variant: 'destructive',
        title: 'Permission Denied',
        description: `Your request to ${error.context.operation} data at ${error.context.path} was denied by security rules.`,
      });

      // For developers, we throw an uncaught exception to surface the rich error
      // in the Next.js development overlay. This is stripped in production.
      if (process.env.NODE_ENV === 'development') {
        throw error;
      }
    };

    errorEmitter.on('permission-error', handleError);

    return () => {
      errorEmitter.off('permission-error', handleError);
    };
  }, [toast]);

  return null;
}
