import { Component } from 'react';

export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Error captured cleanly without crashing the portal
  }

  render() {
    if (this.state.hasError) {
      return (
        <main className="mx-auto max-w-xl px-4 py-16 text-center">
          <div className="rounded-2xl border border-[#d9e4ef] bg-white p-8 shadow-xs">
            <h1 className="text-2xl font-bold text-[#084a85]">Something went wrong</h1>
            <p className="mt-3 text-base text-[#43586f]">
              Please refresh the page or return to the start screen.
            </p>
            <button
              type="button"
              onClick={() => window.location.assign('/')}
              className="mt-6 min-h-[48px] rounded-xl bg-[#0b5ea8] px-6 py-3 text-base font-semibold text-white hover:bg-[#084a85]"
            >
              Reload Portal
            </button>
          </div>
        </main>
      );
    }
    return this.props.children;
  }
}
