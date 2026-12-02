import { useState, useEffect, useMemo } from "react";
import { PackagePlus, Pencil, Trash2, CheckCircle2, AlertCircle, X, Filter, AlertTriangle } from "lucide-react";
import { getAllProducts, createProduct, updateProduct, deleteProduct, getCategories } from "../services/api";

const FALLBACK_IMAGE = "/images/logo.png";

function ManageProducts() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [filterCategory, setFilterCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [editingId, setEditingId] = useState(null);

  // State untuk modal konfirmasi delete
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    price: "",
    description: "",
    image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
    category: "electronics",
  });

  useEffect(() => {
    const loadInitial = async () => {
      setLoading(true);
      try {
        const [prodRes, catData] = await Promise.all([getAllProducts(1, 50), getCategories()]);
        setProducts(prodRes.data || []);
        setCategories(catData);
      } catch (err) {
        setFeedback({ type: "error", text: "Gagal memuat data produk." });
      } finally {
        setLoading(false);
      }
    };
    loadInitial();
  }, []);

  const filteredProducts = useMemo(() => {
    if (filterCategory === "all") return products;
    return products.filter((item) => item.category === filterCategory);
  }, [products, filterCategory]);

  const handleImageError = (e) => {
    e.currentTarget.onerror = null;
    e.currentTarget.src = FALLBACK_IMAGE;
  };

  const resetForm = () => {
    setEditingId(null);
    setFormData({
      title: "",
      price: "",
      description: "",
      image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_SL1500_.jpg",
      category: categories[0] || "electronics",
    });
  };

  const handleEditClick = (product) => {
    setEditingId(product.id);
    setFormData({
      title: product.title,
      price: product.price,
      description: product.description,
      image: product.image,
      category: product.category,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setFeedback(null);
    const payload = {
      ...formData,
      price: parseFloat(formData.price),
    };

    try {
      if (editingId) {
        const updated = await updateProduct(editingId, payload);
        setProducts((prev) => prev.map((item) => (item.id === editingId ? { ...item, ...updated } : item)));
        setFeedback({
          type: "success",
          text: `Perubahan pada produk "${payload.title}" berhasil disimpan.`,
        });
      } else {
        const created = await createProduct(payload);
        const newProduct = {
          ...payload,
          id: created.id || Date.now(),
          rating: { rate: 5.0, count: 1 },
        };
        setProducts((prev) => [newProduct, ...prev]);
        setFilterCategory("all");
        setFeedback({
          type: "success",
          text: `Produk "${newProduct.title}" berhasil ditambahkan ke katalog.`,
        });
      }
      resetForm();
    } catch (err) {
      setFeedback({ type: "error", text: "Operasi gagal. Silakan coba lagi." });
    } finally {
      setSubmitting(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    setFeedback(null);
    try {
      await deleteProduct(deleteTarget.id);
      setProducts((prev) => prev.filter((item) => item.id !== deleteTarget.id));
      setFeedback({
        type: "success",
        text: `Produk "${deleteTarget.title}" telah dihapus dari daftar.`,
      });
      if (editingId === deleteTarget.id) {
        resetForm();
      }
      setDeleteTarget(null);
    } catch (err) {
      setFeedback({ type: "error", text: "Gagal menghapus produk." });
    } finally {
      setDeleting(false);
    }
  };

  return (
    <main className="container-main py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-[#0f172a] flex items-center gap-2">
          <PackagePlus className="text-indigo-600" size={26} />
          <span>Seller Center — Kelola Produk</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Tambahkan produk baru, perbarui informasi harga dan detail, atau hapus produk dari daftar toko Anda.
        </p>
      </div>

      {feedback && (
        <div
          className={`mb-6 p-4 rounded-xl border text-xs font-medium flex items-center justify-between ${
            feedback.type === "success" ? "bg-emerald-50 border-emerald-200 text-emerald-800" : "bg-rose-50 border-rose-200 text-rose-800"
          }`}>
          <div className="flex items-center gap-2">
            {feedback.type === "success" ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            <span>{feedback.text}</span>
          </div>
          <button onClick={() => setFeedback(null)}>
            <X size={15} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Form Tambah / Update */}
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4 lg:sticky lg:top-24">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-[#0f172a]">{editingId ? `Edit Produk #${editingId}` : "Tambah Produk Baru"}</h2>
            {editingId && (
              <button type="button" onClick={resetForm} className="text-xs text-rose-600 hover:underline">
                Batal Edit
              </button>
            )}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Nama Produk</label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="Contoh: Mechanical Keyboard Wireless"
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Harga ($)</label>
              <input
                type="number"
                step="0.01"
                required
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="99.99"
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kategori</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl bg-white capitalize focus:outline-none focus:ring-2 focus:ring-indigo-500/40">
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">URL Gambar Produk</label>
            <input
              type="url"
              required
              value={formData.image}
              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Deskripsi</label>
            <textarea
              rows="3"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Deskripsi singkat spesifikasi produk..."
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
            />
          </div>

          <button type="submit" disabled={submitting} className="btn-primary w-full !py-2.5">
            {submitting ? "Menyimpan..." : editingId ? "Simpan Perubahan" : "Tambah Produk"}
          </button>
        </form>

        {/* Tabel Daftar Produk */}
        <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-[#0f172a]">Daftar Produk Aktif</h2>
              <span className="text-xs text-slate-500">
                Menampilkan {filteredProducts.length} dari {products.length} item
              </span>
            </div>

            <div className="flex items-center gap-2">
              <Filter size={14} className="text-slate-400 shrink-0" />
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                aria-label="Filter Kategori Produk"
                className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 capitalize focus:outline-none focus:ring-2 focus:ring-indigo-500/40">
                <option value="all">Semua Kategori ({products.length})</option>
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {loading ? (
            <div className="p-8 text-center text-sm text-slate-400">Memuat data...</div>
          ) : filteredProducts.length === 0 ? (
            <div className="p-10 text-center">
              <p className="text-sm text-slate-500 mb-2">Belum ada produk pada kategori ini.</p>
              <button onClick={() => setFilterCategory("all")} className="text-xs font-semibold text-indigo-600 hover:underline">
                Tampilkan semua kategori
              </button>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {filteredProducts.map((item) => (
                <div key={item.id} className="p-4 flex items-center justify-between gap-4 hover:bg-slate-50 transition">
                  <div className="flex items-center gap-3 min-w-0">
                    <img
                      src={item.image || FALLBACK_IMAGE}
                      alt={item.title}
                      onError={handleImageError}
                      className="w-12 h-12 object-contain rounded-lg border border-slate-200 p-1 bg-white shrink-0"
                    />
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-slate-800 truncate">{item.title}</h3>
                      <div className="flex items-center gap-2 text-xs text-slate-500 mt-0.5">
                        <span className="font-bold text-indigo-600">${Number(item.price).toFixed(2)}</span>
                        <span>•</span>
                        <span className="capitalize bg-slate-100 px-2 py-0.5 rounded text-[11px]">{item.category}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => handleEditClick(item)}
                      title="Edit Produk"
                      className="p-2 rounded-lg text-amber-600 bg-amber-50 hover:bg-amber-100 transition">
                      <Pencil size={15} />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(item)}
                      title="Hapus Produk"
                      className="p-2 rounded-lg text-rose-600 bg-rose-50 hover:bg-rose-100 transition">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Modal Pop-up Konfirmasi Delete */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4"
          onClick={() => !deleting && setDeleteTarget(null)}>
          <div className="bg-white rounded-2xl border border-slate-200 max-w-md w-full p-6 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center shrink-0">
                <AlertTriangle size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-extrabold text-[#0f172a]">Hapus Produk?</h3>
                <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                  Apakah Anda yakin ingin menghapus produk <strong className="text-slate-800">"{deleteTarget.title}"</strong>? Tindakan ini tidak
                  dapat dibatalkan.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2.5 mt-6">
              <button
                type="button"
                disabled={deleting}
                onClick={() => setDeleteTarget(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-50 transition">
                Batal
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold disabled:opacity-50 transition">
                {deleting ? "Menghapus..." : "Ya, Hapus"}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default ManageProducts;
