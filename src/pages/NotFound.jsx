import { Link } from "react-router-dom";
import { Home, ArrowLeft, Compass } from "lucide-react";

function NotFound() {
  return (
    <main className="container-main py-16 md:py-24 flex items-center justify-center">
      <div className="max-w-lg w-full bg-white rounded-3xl border border-slate-200 p-8 md:p-12 text-center shadow-sm">
        <div className="w-16 h-16 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-5">
          <Compass size={32} />
        </div>

        <span className="inline-block text-xs font-extrabold uppercase tracking-widest bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full mb-3">
          Error 404
        </span>

        <h1 className="text-2xl md:text-3xl font-extrabold text-[#0f172a] mb-3">Halaman Tidak Ditemukan</h1>

        <p className="text-sm text-slate-500 leading-relaxed mb-8">
          Maaf, halaman atau produk yang Anda cari mungkin telah dipindahkan, dihapus, atau alamat URL yang dimasukkan salah.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link to="/" className="btn-primary w-full sm:w-auto !py-2.5 !px-5">
            <Home size={16} />
            <span>Kembali ke Beranda</span>
          </Link>
          <button
            type="button"
            onClick={() => window.history.back()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition">
            <ArrowLeft size={15} />
            <span>Halaman Sebelumnya</span>
          </button>
        </div>
      </div>
    </main>
  );
}

export default NotFound;
