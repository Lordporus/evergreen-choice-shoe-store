/**
 * Lightweight Analytics — Zero external dependencies.
 *
 * - Queues events in memory
 * - Flushes to POST /api/events every 10 s (fire-and-forget)
 * - Falls back to console.info in dev
 * - Tracks: page_view, filter_applied, product_viewed,
 *           add_to_cart, wishlist_toggle, cta_click,
 *           feedback, frontend_error
 */

export type EventName =
  | 'page_view'
  | 'filter_applied'
  | 'product_viewed'
  | 'add_to_cart'
  | 'wishlist_toggle'
  | 'cta_click'
  | 'feedback'
  | 'frontend_error'
  | 'search_query'
  | 'intent_detected'
  | 'tool_click';

export interface AnalyticsEvent {
  event: EventName;
  props?: Record<string, unknown>;
  ts: string; // ISO timestamp
  session: string; // anonymous session id
  path: string; // current pathname
}

// ── Session ID ───────────────────────────────────────────
function getSessionId(): string {
  const key = 'eg_sid';
  let sid = sessionStorage.getItem(key);
  if (!sid) {
    sid = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
    sessionStorage.setItem(key, sid);
  }
  return sid;
}

// ── Analytics Singleton ──────────────────────────────────
class Analytics {
  private queue: AnalyticsEvent[] = [];
  private flushTimer: ReturnType<typeof setInterval> | null = null;
  private readonly FLUSH_INTERVAL_MS = 10_000;
  private readonly MAX_QUEUE = 50;

  constructor() {
    // Start flush loop only in browser context
    if (typeof window !== 'undefined') {
      this.flushTimer = setInterval(() => this.flush(), this.FLUSH_INTERVAL_MS);
      // Flush on page unload (best-effort)
      window.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') this.flush();
      });
    }
  }

  track(event: EventName, props?: Record<string, unknown>): void {
    const entry: AnalyticsEvent = {
      event,
      props,
      ts: new Date().toISOString(),
      session: getSessionId(),
      path: typeof window !== 'undefined' ? window.location.pathname : '',
    };

    // Dev: pretty-print to console
    if ((import.meta as any).env?.DEV) {
      console.info(`[Analytics] ${entry.event}`, props ?? '');
    }

    this.queue.push(entry);

    // Flush immediately if queue is large
    if (this.queue.length >= this.MAX_QUEUE) {
      this.flush();
    }
  }

  trackError(error: Error, context?: string): void {
    this.track('frontend_error', {
      message: error.message,
      name: error.name,
      context,
      // Intentionally omit stack trace in prod to avoid leaking code paths
      stack: (import.meta as any).env?.DEV ? error.stack : undefined,
    });
    this.flush(); // Flush errors immediately
  }

  private flush(): void {
    if (this.queue.length === 0) return;

    const batch = this.queue.splice(0, this.queue.length);

    // Fire-and-forget POST — never throw, never block UI
    fetch('/api/events', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ events: batch }),
      // keepalive allows the request to outlive the page
      keepalive: true,
    }).catch(() => {
      // Silently ignore — analytics should never break the app
    });
  }

  destroy(): void {
    if (this.flushTimer) clearInterval(this.flushTimer);
  }
}

// Export a single shared instance
export const analytics = new Analytics();

// Convenience wrapper
export function track(event: EventName, props?: Record<string, unknown>): void {
  analytics.track(event, props);
}
