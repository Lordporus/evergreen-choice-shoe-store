/**
 * FeedbackWidget — lightweight "Was this helpful?" floating pill.
 *
 * - Appears after `delayMs` (default 45 s) to avoid interrupting users
 * - Logs Yes / No via analytics.track('feedback', ...)
 * - Auto-dismisses after response
 * - Respects prefers-reduced-motion
 */

import { useState, useEffect } from 'react';
import { ThumbsUp, ThumbsDown, X } from 'lucide-react';
import { useAnalytics } from '../hooks/useAnalytics';

interface FeedbackWidgetProps {
  /** Page context label sent with the event, e.g. product name */
  context?: string;
  /** Delay in ms before the widget appears (default: 45 000) */
  delayMs?: number;
}

type FeedbackState = 'hidden' | 'visible' | 'submitted';

export default function FeedbackWidget({
  context = 'page',
  delayMs = 45_000,
}: FeedbackWidgetProps) {
  const [state, setState] = useState<FeedbackState>('hidden');
  const { track } = useAnalytics();

  useEffect(() => {
    const timer = setTimeout(() => setState('visible'), delayMs);
    return () => clearTimeout(timer);
  }, [delayMs]);

  const handleFeedback = (value: 'yes' | 'no') => {
    track('feedback', { value, context });
    setState('submitted');

    // Auto-dismiss after short thank-you
    setTimeout(() => setState('hidden'), 3_000);
  };

  const handleDismiss = () => {
    track('feedback', { value: 'dismissed', context });
    setState('hidden');
  };

  if (state === 'hidden') return null;

  return (
    <div
      role="region"
      aria-label="Page feedback"
      style={{
        position: 'fixed',
        bottom: '24px',
        right: '24px',
        zIndex: 9000,
        animation: 'eg-feedback-in 0.3s ease',
      }}
    >
      <style>{`
        @keyframes eg-feedback-in {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .eg-feedback-pill { animation: none !important; }
        }
      `}</style>

      <div
        className="eg-feedback-pill"
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '12px',
          padding: '12px 16px',
          background: 'var(--bg-primary, #FAF8F4)',
          border: '1px solid rgba(0,0,0,0.08)',
          borderRadius: '999px',
          boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
          fontFamily: 'inherit',
          fontSize: '13px',
          color: 'var(--text-primary, #1A1A18)',
          whiteSpace: 'nowrap',
        }}
      >
        {state === 'submitted' ? (
          <span style={{ padding: '0 4px', fontWeight: 500 }}>
            Thanks for your feedback! 🌿
          </span>
        ) : (
          <>
            <span style={{ opacity: 0.7 }}>Was this helpful?</span>

            <button
              id="feedback-yes"
              onClick={() => handleFeedback('yes')}
              aria-label="Yes, this was helpful"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 12px',
                background: '#2D6A4F',
                color: '#fff',
                border: 'none',
                borderRadius: '999px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 600,
                transition: 'opacity 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.85')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}
            >
              <ThumbsUp size={13} />
              Yes
            </button>

            <button
              id="feedback-no"
              onClick={() => handleFeedback('no')}
              aria-label="No, this was not helpful"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                padding: '6px 12px',
                background: 'transparent',
                color: 'var(--text-primary, #1A1A18)',
                border: '1px solid rgba(0,0,0,0.12)',
                borderRadius: '999px',
                cursor: 'pointer',
                fontSize: '12px',
                fontWeight: 600,
                transition: 'background 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,0,0,0.04)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
            >
              <ThumbsDown size={13} />
              No
            </button>

            <button
              onClick={handleDismiss}
              aria-label="Dismiss feedback widget"
              style={{
                display: 'flex',
                alignItems: 'center',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '4px',
                opacity: 0.4,
                color: 'inherit',
                transition: 'opacity 0.15s',
              }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.8')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '0.4')}
            >
              <X size={14} />
            </button>
          </>
        )}
      </div>
    </div>
  );
}
