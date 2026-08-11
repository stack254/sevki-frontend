import { Component } from "react";
import sevcoLogo from "../assets/sevco-machinery-logo.webp";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    if (import.meta.env.DEV) {
      console.error("Application render error", error, info);
    }
  }

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <main className="min-h-screen bg-stone-50 flex items-center justify-center px-4">
        <div className="max-w-xl text-center">
          <img src={sevcoLogo} alt="Sevco Machinery" className="h-14 w-auto mx-auto" />
          <p className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-orange-600">Something went wrong</p>
          <h1 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-gray-950">
            The workshop hit a temporary fault.
          </h1>
          <p className="mt-4 leading-7 text-gray-600">
            Refresh the page to try again. Your locally saved cart will remain available.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="rounded-lg bg-gray-950 px-6 py-3 text-sm font-semibold text-white hover:bg-orange-600"
            >
              Refresh page
            </button>
            <a href="/" className="rounded-lg border border-gray-300 bg-white px-6 py-3 text-sm font-semibold text-gray-900 hover:border-gray-500">
              Return home
            </a>
          </div>
        </div>
      </main>
    );
  }
}

export default ErrorBoundary;
