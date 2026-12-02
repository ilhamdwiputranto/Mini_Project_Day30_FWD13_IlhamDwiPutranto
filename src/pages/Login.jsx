import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { LogIn, AlertCircle, KeyRound, User, Info, ShieldAlert } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Login() {
  const [username, setUsername] = useState("mor_2314");
  const [password, setPassword] = useState("83r5^_");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const from = location.state?.from?.pathname || "/users";
  const redirectMessage = location.state?.message;

  useEffect(() => {
    if (isAuthenticated) {
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, from]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(username.trim(), password);
      navigate(from, { replace: true });
    } catch (err) {
      const msg = err.response?.data || "Login gagal! Periksa kembali username dan password Anda.";
      setError(typeof msg === "string" ? msg : "Username atau password salah.");
    } finally {
      setLoading(false);
    }
  };

  if (isAuthenticated) {
    return null;
  }

  return (
    <main className="container-main py-12 flex justify-center">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto mb-3">
            <LogIn size={24} />
          </div>
          <h1 className="text-2xl font-extrabold text-[#0f172a]">Masuk ke DibiTech</h1>
          <p className="text-xs text-slate-500 mt-1">Gunakan kredensial FakeStore API untuk mendapatkan akses token</p>
        </div>

        {/* Peringatan jika dialihkan dari halaman yang butuh login */}
        {redirectMessage && !error && (
          <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs flex items-center gap-2">
            <ShieldAlert size={16} className="shrink-0 text-amber-600" />
            <span>{redirectMessage}</span>
          </div>
        )}

        {/* Info Demo Account */}
        <div className="mb-5 p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-100 text-xs text-indigo-900">
          <div className="flex items-center gap-1.5 font-bold mb-1 text-indigo-700">
            <Info size={14} />
            <span>Akun Demo FakeStore API (Siap Pakai):</span>
          </div>
          <p>
            Username: <code className="bg-white px-1.5 py-0.5 rounded font-mono">mor_2314</code> • Password:{" "}
            <code className="bg-white px-1.5 py-0.5 rounded font-mono">83r5^_</code>
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2">
            <AlertCircle size={16} className="shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Username</label>
            <div className="relative">
              <User size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username"
                className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">Password</label>
            <div className="relative">
              <KeyRound size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Masukkan password"
                className="w-full pl-10 pr-3 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500"
              />
            </div>
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full !py-2.5">
            {loading ? "Memverifikasi..." : "Login Sekarang"}
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-6">
          Belum punya akun?{" "}
          <Link to="/register" className="font-semibold text-indigo-600 hover:underline">
            Daftar Akun Baru
          </Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
