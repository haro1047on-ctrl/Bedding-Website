import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

/** On-brand fallback so a render error never leaves a blank page. */
export class ErrorBoundary extends React.Component<
  {
    children: React.ReactNode;
    /** Local fallback; when omitted the full-page fallback is used. */
    fallback?: React.ReactNode;
    /** Changing this value clears a caught error (e.g. on navigation). */
    resetKey?: string;
  },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  componentDidUpdate(prevProps: { resetKey?: string }) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false });
    }
  }

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    // No external reporting service yet; keep a console trace for support.
    console.error('Loomhouse render error:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
    if (this.props.fallback !== undefined) return this.props.fallback;
    return (
      <div className="min-h-screen bg-[#EBDEC7] text-[#2C1F16] flex items-center justify-center px-6 font-grotesque">
        <div className="max-w-md text-center space-y-4">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#2C1F16]/75">
            Loomhouse · Textiles · Home · Living
          </p>
          <h1 className="font-serif text-3xl font-normal">Something unravelled.</h1>
          <p className="text-sm text-[#2C1F16]/80 leading-relaxed">
            The page hit an unexpected error. Reloading usually restores it;
            your bag is saved on this device.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-7 py-3.5 bg-[#2C1F16] text-[#EBDEC7] hover:bg-[#2C1F16]/90 text-xs uppercase tracking-[0.2em] font-semibold rounded-xs"
          >
            Reload page
          </button>
        </div>
      </div>
    );
  }
}

/**
 * Local boundary for lazy-loaded sections/modals: a failed chunk
 * degrades that section only instead of taking down the whole page.
 */
export const LazySectionBoundary: React.FC<{
  label: string;
  resetKey?: string;
  compact?: boolean;
  children: React.ReactNode;
}> = ({ label, resetKey, compact, children }) => (
  <ErrorBoundary
    resetKey={resetKey}
    fallback={
      <div
        role="alert"
        className={
          compact
            ? 'fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-[#2C1F16] text-[#EBDEC7] px-5 py-3 text-xs font-sans shadow-elevated rounded-xs flex items-center gap-3'
            : 'pt-32 pb-24 px-6 text-center space-y-4'
        }
      >
        <p className={compact ? '' : 'text-sm text-[#2C1F16]/80'}>
          {label} could not load. Check your connection and reload.
        </p>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className={
            compact
              ? 'underline underline-offset-2 uppercase tracking-[0.15em] text-[11px] font-semibold'
              : 'px-7 py-3.5 bg-[#2C1F16] text-[#EBDEC7] text-xs uppercase tracking-[0.2em] font-semibold rounded-xs'
          }
        >
          Reload
        </button>
      </div>
    }
  >
    {children}
  </ErrorBoundary>
);
