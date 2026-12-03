import React from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryState {
  hasError: boolean;
  message: string;
}

export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, message: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return {
      hasError: true,
      message: error?.message || 'An unexpected error occurred.',
    };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, info);
  }

  render() {
    if (this.state.hasError) {
      let friendlyMessage = 'Something went wrong while loading your CodeSphere workspace.';
      try {
        const parsed = JSON.parse(this.state.message);
        if (parsed?.error) {
          friendlyMessage = parsed.error.includes('Missing or insufficient permissions')
            ? 'Unable to access this resource. Please reload CodeSphere.'
            : parsed.error;
        }
      } catch {
        if (this.state.message) {
          friendlyMessage = this.state.message;
        }
      }

      return (
        <div className="min-h-screen bg-[#03082E] text-white flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[#08124B] border border-[#1A2F80] rounded-2xl p-6 text-center space-y-4 shadow-2xl">
            <div className="w-12 h-12 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/40 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-white">Workspace Error</h2>
            <p className="text-xs text-[#C7D8FA] leading-relaxed">{friendlyMessage}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-[#0284C7] via-[#2563EB] to-[#7C3AED] text-white text-xs font-bold cursor-pointer hover:brightness-110 transition"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Reload CodeSphere</span>
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
