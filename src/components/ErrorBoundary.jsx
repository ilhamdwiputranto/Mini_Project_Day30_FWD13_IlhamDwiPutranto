import { Component } from "react";
import { AlertTriangle, RotateCcw, Home } from "lucide-react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Application Error:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-white rounded-3xl border border-slate-200 p-8 text-center shadow-sm">
            <div className="w-14 h-14 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center mx-auto mb-4">
              <AlertTriangle size={28} />
            </div>
            <h1 className="text-xl font-extrabold text-[#0f172a] mb-2">Terjadi Kesalahan Sistem</h1>
            <p className="text-xs text-slate-500 leading-relaxed mb-6">
              Maaf, aplikasi mengalami kendala tak terduga saat memuat halaman ini. Silakan muat ulang halaman atau kembali ke beranda.
            </p>
            <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
              <button type="button" onClick={() => window.location.reload()} className="btn-primary !py-2.5 !px-4">
                <RotateCcw size={15} />
                <span>Muat Ulang</span>
              </button>
              <a
                href="/"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition">
                <Home size={15} />
                <span>Ke Beranda</span>
              </a>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
