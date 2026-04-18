/**
 * Global Error Boundary — catches uncaught React render errors
 * and displays a branded recovery screen instead of a white page.
 */

import React, { Component, type ReactNode } from 'react';
import { analytics } from '../lib/analytics';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Structured log for server-side aggregation
    console.error('[ErrorBoundary]', error.message, info.componentStack);
    // Forward to analytics pipeline (fires immediately)
    analytics.trackError(error, `ErrorBoundary${info.componentStack?.split('\n')[1]?.trim() ?? ''}`);
  }

  private handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = '/';
  };

  render() {
    if (this.state.hasError) {
      return (
        <main
          role="alert"
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem',
            fontFamily: 'system-ui, sans-serif',
            backgroundColor: '#FAF8F4',
            color: '#1A1A18',
            textAlign: 'center',
          }}
        >
          <h1 style={{ fontSize: '2rem', marginBottom: '0.5rem', fontWeight: 600 }}>
            Something went wrong
          </h1>
          <p style={{ fontSize: '1rem', opacity: 0.6, maxWidth: '28rem', marginBottom: '2rem' }}>
            We hit an unexpected error. This has been logged and our team will look into it.
          </p>
          <button
            onClick={this.handleReset}
            style={{
              padding: '0.75rem 2rem',
              background: '#2D6A4F',
              color: '#fff',
              border: 'none',
              borderRadius: '4px',
              fontSize: '0.875rem',
              fontWeight: 600,
              cursor: 'pointer',
            }}
          >
            Return to Home
          </button>
          {(import.meta as any).env?.DEV && this.state.error && (
            <pre
              style={{
                marginTop: '2rem',
                padding: '1rem',
                background: '#f0f0f0',
                borderRadius: '4px',
                fontSize: '0.75rem',
                maxWidth: '40rem',
                overflow: 'auto',
                textAlign: 'left',
              }}
            >
              {this.state.error.message}
              {'\n'}
              {this.state.error.stack}
            </pre>
          )}
        </main>
      );
    }

    return this.props.children;
  }
}
