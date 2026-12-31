import React from 'react';

interface ErrorBoundaryState {
  hasError: boolean;
}

/** On-brand fallback so a render error never leaves a blank page. */
export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error) {
    // No external reporting service yet; keep a console trace for support.
    console.error('Loomhouse render error:', error);
  }

  render() {
    if (!this.state.hasError) return this.props.children;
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
