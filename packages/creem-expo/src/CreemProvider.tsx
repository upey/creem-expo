/**
 * CreemProvider — React Context for Creem SDK
 *
 * Wraps the application to provide Creem configuration and checkout functionality.
 * Manages the API client lifecycle and exposes checkout state.
 */

import React, { createContext, useContext, useMemo, useState, useCallback } from 'react';
import { CreemApiClient } from './api';
import type {
  CreemConfig,
  CreemContextValue,
  CreemProviderProps,
  CheckoutCreateParams,
  CheckoutSession,
} from './types';

const CreemContext = createContext<CreemContextValue | null>(null);

export function CreemProvider({ config, children }: CreemProviderProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const client = useMemo(() => new CreemApiClient(config), [config]);

  const checkout = useCallback(
    async (params: CheckoutCreateParams): Promise<CheckoutSession> => {
      setIsLoading(true);
      setError(null);
      try {
        const session = await client.createCheckout(params);
        return session;
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        setError(error);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [client],
  );

  const clearError = useCallback(() => setError(null), []);

  const value = useMemo<CreemContextValue>(
    () => ({
      config,
      checkout,
      isLoading,
      error,
      clearError,
    }),
    [config, checkout, isLoading, error, clearError],
  );

  return (
    <CreemContext.Provider value={value}>
      {children}
    </CreemContext.Provider>
  );
}

export function useCreemContext(): CreemContextValue {
  const context = useContext(CreemContext);
  if (!context) {
    throw new Error(
      'useCreemContext must be used within a <CreemProvider>. ' +
      'Wrap your app with <CreemProvider config={{ apiKey: "..." }}>.',
    );
  }
  return context;
}
