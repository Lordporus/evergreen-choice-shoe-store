/**
 * useAnalytics — thin React hook around the analytics singleton.
 *
 * Usage:
 *   const { track } = useAnalytics();
 *   track('add_to_cart', { productId: '1', price: 189 });
 */

import { useCallback } from 'react';
import { track as _track, type EventName } from '../lib/analytics';

export function useAnalytics() {
  const track = useCallback(
    (event: EventName, props?: Record<string, unknown>) => {
      _track(event, props);
    },
    []
  );

  return { track };
}
