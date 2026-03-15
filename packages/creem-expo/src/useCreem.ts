/**
 * useCreem — Primary checkout hook
 *
 * Provides a simple interface to create checkout sessions.
 * Must be used within a <CreemProvider>.
 */

import { useCreemContext } from './CreemProvider';
import type { UseCreemReturn } from './types';

export function useCreem(): UseCreemReturn {
  const { checkout, isLoading, error, clearError } = useCreemContext();

  return {
    checkout,
    isLoading,
    error,
    clearError,
  };
}
