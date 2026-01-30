import type { ReactNode } from 'react';
import { Component } from 'react';

type Props = {
  children: ReactNode;
};

type State = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    console.error('Unhandled error:', error);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="mx-auto flex max-w-3xl flex-col gap-3 rounded-md bg-white p-6 shadow-sm border border-zinc-200 dark:bg-zinc-900 dark:border-zinc-800">
          <h2 className="text-xl font-semibold">Something went wrong</h2>
          <p className="text-sm text-zinc-700 dark:text-zinc-300">
            Try refreshing the page. If the issue persists, please report it.
          </p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="h-10 w-fit rounded-md bg-zinc-900 px-4 text-sm font-semibold text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
          >
            Refresh
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
