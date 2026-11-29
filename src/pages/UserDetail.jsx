import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Mail, Phone, MapPin, User, ShieldCheck, AlertCircle } from "lucide-react";
import { getUserById } from "../services/api";

function UserDetail() {
  const { id } = useParams();
  const [userData, setUserData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getUserById(id);
        if (!data || !data.id) {
          throw new Error("User tidak ditemukan.");
        }
        setUserData(data);
      } catch (err) {
        setError("Gagal memuat detail user.");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [id]);

  if (loading) {
    return (
      <main className="container-main py-10">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 p-8 animate-pulse space-y-4">
          <div className="h-16 w-16 bg-slate-200 rounded-full"></div>
          <div className="h-6 bg-slate-200 rounded w-1/2"></div>
          <div className="h-24 bg-slate-200 rounded w-full"></div>
        </div>
      </main>
    );
  }

  if (error || !userData) {
    return (
      <main className="container-main py-10">
        <div className="max-w-2xl mx-auto bg-rose-50 border border-rose-200 text-rose-700 p-8 rounded-2xl text-center">
          <AlertCircle className="mx-auto mb-2" size={28} />
          <p className="font-semibold mb-4">{error}</p>
          <Link to="/users" className="btn-primary">
            <ArrowLeft size={16} /> Kembali ke Daftar User
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container-main py-8">
      <div className="max-w-2xl mx-auto">
        <Link to="/users" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 mb-6 transition">
          <ArrowLeft size={16} />
          Kembali ke Users Directory
        </Link>

        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="bg-gradient-to-r from-[#0f172a] to-indigo-950 p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-indigo-500/30 border border-indigo-400/40 flex items-center justify-center text-2xl font-extrabold uppercase">
                {userData.name?.firstname?.[0]}
                {userData.name?.lastname?.[0]}
              </div>
              <div>
                <h1 className="text-2xl font-extrabold capitalize">
                  {userData.name?.firstname} {userData.name?.lastname}
                </h1>
                <p className="text-sm text-indigo-300">@{userData.username}</p>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full">
              <ShieldCheck size={14} />
              Single User Protected
            </span>
          </div>

          <div className="p-6 sm:p-8 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <Mail size={14} /> Email
                </span>
                <p className="text-sm font-semibold text-slate-800">{userData.email}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <Phone size={14} /> Nomor Telepon
                </span>
                <p className="text-sm font-semibold text-slate-800">{userData.phone}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <User size={14} /> User ID
                </span>
                <p className="text-sm font-semibold text-slate-800">#{userData.id}</p>
              </div>

              <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
                <span className="text-xs text-slate-400 flex items-center gap-1.5 mb-1">
                  <MapPin size={14} /> Kota & Kode Pos
                </span>
                <p className="text-sm font-semibold text-slate-800 capitalize">
                  {userData.address?.city}, {userData.address?.zipcode}
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-100">
              <span className="text-xs text-slate-400 block mb-1">Alamat Lengkap</span>
              <p className="text-sm font-medium text-slate-700 capitalize">
                {userData.address?.street} No. {userData.address?.number}, {userData.address?.city}
              </p>
              {userData.address?.geolocation && (
                <p className="text-xs text-slate-400 mt-1 font-mono">
                  Koordinat: {userData.address.geolocation.lat}, {userData.address.geolocation.long}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default UserDetail;
