import { Component, ErrorInfo, ReactNode } from 'react';
import { CONTACT } from '../constants/contact';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Aurelia Estates render error:', error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B192C] text-white flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-xl bg-[#10233D] border border-white/15 p-8 text-center space-y-4">
            <h1 className="font-display text-3xl font-semibold text-[#D4AF37]">
              Aurelia Estates
            </h1>
            <p className="text-sm text-slate-200 leading-relaxed">
              Something interrupted the page display. Please reload the page, or reach us directly below.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="px-5 py-2.5 rounded-lg bg-[#D4AF37] text-[#0B192C] text-sm font-semibold cursor-pointer"
              >
                Reload Page
              </button>
              <a
                href={CONTACT.telHref}
                className="px-5 py-2.5 rounded-lg border border-white/30 text-white text-sm font-semibold"
              >
                Call {CONTACT.phoneRaw}
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
