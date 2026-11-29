import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Users, Mail, Phone, MapPin, ShieldCheck, ArrowRight, AlertCircle } from "lucide-react";
import { getAllUsers } from "../services/api";
import { useAuth } from "../context/AuthContext";
import Pagination from "../components/Pagination";

const USERS_PER_PAGE = 6;

function UsersList() {
  const [users, setUsers] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { token } = useAuth();

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getAllUsers();
        setUsers(data);
      } catch (err) {
        setError("Gagal mengambil daftar user dari API.");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  const totalPages = Math.ceil(users.length / USERS_PER_PAGE);
  const paginatedUsers = users.slice((currentPage - 1) * USERS_PER_PAGE, currentPage * USERS_PER_PAGE);

  return (
    <main className="container-main py-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8 bg-[#0f172a] text-white p-6 rounded-2xl shadow-md">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-950/70 border border-emerald-700/50 px-2.5 py-1 rounded-full mb-2">
            <ShieldCheck size={14} />
            <span>Protected Route • Bearer Token Active</span>
          </div>
          <h1 className="text-2xl font-extrabold flex items-center gap-2">
            <Users size={24} className="text-indigo-400" />
            <span>Daftar User / Pembeli</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Data diambil dari endpoint <code className="text-indigo-300">GET /users</code> dengan header otorisasi token.
          </p>
        </div>

        <div className="text-xs bg-slate-800/80 border border-slate-700 px-3 py-2 rounded-xl max-w-xs truncate">
          <span className="text-slate-400 block">Session Token:</span>
          <code className="text-indigo-300 font-mono">{token?.slice(0, 28)}...</code>
        </div>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-slate-200 p-5 animate-pulse space-y-3">
              <div className="h-5 bg-slate-200 rounded w-1/2"></div>
              <div className="h-3 bg-slate-200 rounded w-3/4"></div>
              <div className="h-3 bg-slate-200 rounded w-2/3"></div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 p-8 rounded-2xl text-center">
          <AlertCircle className="mx-auto mb-2" size={28} />
          <p className="font-semibold">{error}</p>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {paginatedUsers.map((u) => (
              <div
                key={u.id}
                className="bg-white rounded-2xl border border-slate-200 p-5 hover:border-indigo-300 hover:shadow-md transition flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-700 font-bold flex items-center justify-center uppercase">
                      {u.name?.firstname?.[0]}
                      {u.name?.lastname?.[0]}
                    </div>
                    <span className="text-xs font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded">ID #{u.id}</span>
                  </div>

                  <h3 className="text-base font-bold text-[#0f172a] capitalize">
                    {u.name?.firstname} {u.name?.lastname}
                  </h3>
                  <p className="text-xs font-medium text-indigo-600 mb-4">@{u.username}</p>

                  <div className="space-y-2 text-xs text-slate-600 mb-5">
                    <div className="flex items-center gap-2">
                      <Mail size={14} className="text-slate-400 shrink-0" />
                      <span className="truncate">{u.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone size={14} className="text-slate-400 shrink-0" />
                      <span>{u.phone}</span>
                    </div>
                    <div className="flex items-center gap-2 capitalize">
                      <MapPin size={14} className="text-slate-400 shrink-0" />
                      <span>{u.address?.city}</span>
                    </div>
                  </div>
                </div>

                <Link
                  to={`/users/${u.id}`}
                  className="w-full inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-indigo-600 bg-indigo-50 hover:bg-indigo-600 hover:text-white py-2.5 rounded-xl transition">
                  <span>Lihat Detail User</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            ))}
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setCurrentPage} />
        </>
      )}
    </main>
  );
}

export default UsersList;
