/**
 * useSubscription — Subscription management hook
 *
 * Fetches subscription details and provides actions for cancellation
 * and billing portal access.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import * as Linking from 'expo-linking';
import { CreemApiClient } from './api';
import { useCreemContext } from './CreemProvider';
import type { Subscription, SubscriptionCancelParams, UseSubscriptionReturn } from './types';

export function useSubscription(subscriptionId: string | null): UseSubscriptionReturn {
  const { config } = useCreemContext();
  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const client = useMemo(() => new CreemApiClient(config), [config]);

  const refresh = useCallback(async () => {
    if (!subscriptionId) return;

    setIsLoading(true);
    setError(null);
    try {
      const sub = await client.getSubscription(subscriptionId);
      setSubscription(sub);
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      setError(error);
    } finally {
      setIsLoading(false);
    }
  }, [client, subscriptionId]);

  const cancel = useCallback(
    async (params?: SubscriptionCancelParams) => {
      if (!subscriptionId) return;

      setIsLoading(true);
      setError(null);
      try {
        const updated = await client.cancelSubscription(
          subscriptionId,
          params || { mode: 'end_of_period' },
        );
        setSubscription(updated);
      } catch (err) {
        const error = err instanceof Error ? err : new Error(String(err));
        setError(error);
        throw error;
      } finally {
        setIsLoading(false);
      }
    },
    [client, subscriptionId],
  );

  const openPortal = useCallback(async () => {
    if (!subscription?.customer?.id) {
      throw new Error('No customer ID available. Ensure the subscription is loaded.');
    }

    setIsLoading(true);
    setError(null);
    try {
      const links = await client.getCustomerBillingLinks(subscription.customer.id);
      await Linking.openURL(links.customerPortalLink);
    } catch (err) {
      const error = err instanceof Error ? err : new Error(String(err));
      setError(error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, [client, subscription?.customer?.id]);

  // Fetch subscription on mount and when ID changes
  useEffect(() => {
    if (subscriptionId) {
      refresh();
    }
  }, [subscriptionId]); // eslint-disable-line react-hooks/exhaustive-deps

  return {
    subscription,
    isLoading,
    error,
    refresh,
    cancel,
    openPortal,
  };
}
