import React from 'react';
import { ShieldAlert, RefreshCw, Home } from 'lucide-react';
import { Link } from 'react-router-dom';

export class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null, errorInfo: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    componentDidCatch(error, errorInfo) {
        this.setState({ error, errorInfo });
        console.error("Uncaught error intercepted by ErrorBoundary:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen w-full bg-brand-light flex items-center justify-center p-6 font-inter">
                    <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                        <div className="bg-red-50 p-8 flex flex-col items-center text-center border-b border-red-100">
                            <div className="w-20 h-20 bg-red-100 text-red-600 rounded-full flex items-center justify-center mb-6 shadow-inner">
                                <ShieldAlert size={40} strokeWidth={1.5} />
                            </div>
                            <h1 className="text-3xl font-outfit font-black text-brand-navy mb-3">
                                Oops! Something went technically wrong.
                            </h1>
                            <p className="text-gray-600 max-w-md">
                                A critical rendering error occurred in this view. We've safely intercepted the crash to prevent the site from freezing.
                            </p>
                        </div>

                        <div className="p-8 bg-gray-50/50">
                            {this.state.error && (
                                <div className="mb-8">
                                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">Error Details for Developers</h4>
                                    <div className="bg-brand-navy rounded-xl p-4 overflow-x-auto">
                                        <code className="text-brand-gold text-sm font-mono whitespace-pre-wrap break-words">
                                            {this.state.error.toString()}
                                        </code>
                                    </div>
                                </div>
                            )}

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <button
                                    onClick={() => window.location.reload()}
                                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-brand-gold text-white font-bold hover:bg-[#7a1518] transition-colors w-full sm:w-auto justify-center"
                                >
                                    <RefreshCw size={18} /> Reload Page
                                </button>
                                <a 
                                    href="/"
                                    className="flex items-center gap-2 px-6 py-3 rounded-full bg-white text-brand-navy border border-gray-200 font-bold hover:bg-gray-50 transition-colors w-full sm:w-auto justify-center"
                                >
                                    <Home size={18} /> Return Home
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
