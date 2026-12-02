import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { ShoppingBag, Trash2, Plus, Minus, ArrowLeft, CheckCircle2 } from "lucide-react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { getAllProducts } from "../services/api";
import Card from "../components/Card";

function Cart() {
  const { cart, updateQty, removeFromCart, clearCart, totalPrice } = useCart();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [checkedOut, setCheckedOut] = useState(false);
  const [allProducts, setAllProducts] = useState([]);
  const [loadingRecs, setLoadingRecs] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const res = await getAllProducts(1, 20);
        setAllProducts(res.data || []);
      } catch (err) {
        console.error("Gagal memuat rekomendasi produk:", err);
      } finally {
        setLoadingRecs(false);
      }
    };
    fetchRecommendations();
  }, []);

  const cartIds = new Set(cart.map((item) => item.id));
  const recommendedProducts = allProducts.filter((product) => !cartIds.has(product.id)).slice(0, 4);

  const handleCheckout = () => {
    if (!isAuthenticated) {
      navigate("/login", {
        state: {
          from: location,
          message: "Silakan login terlebih dahulu untuk melanjutkan proses checkout.",
        },
      });
      return;
    }

    clearCart();
    setCheckedOut(true);
  };

  if (checkedOut) {
    return (
      <main className="container-main py-16 text-center">
        <div className="max-w-md mx-auto bg-white rounded-2xl border border-slate-200 p-8 shadow-sm">
          <CheckCircle2 size={48} className="text-emerald-500 mx-auto mb-3" />
          <h1 className="text-xl font-extrabold text-[#0f172a] mb-2">Pesanan Berhasil!</h1>
          <p className="text-xs text-slate-500 mb-6">Terima kasih telah berbelanja di DibiTech Marketplace.</p>
          <Link to="/" className="btn-primary">
            Lanjut Belanja
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container-main py-8">
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-xl sm:text-2xl font-extrabold text-[#0f172a] flex items-center gap-2">
          <ShoppingBag className="text-indigo-600 shrink-0" size={24} />
          <span>Keranjang Belanja</span>
        </h1>
        <Link to="/" className="text-xs font-semibold text-indigo-600 hover:underline flex items-center gap-1 shrink-0">
          <ArrowLeft size={14} /> Kembali Belanja
        </Link>
      </div>

      {cart.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center">
          <p className="text-slate-500 text-sm mb-4">Keranjang belanja Anda masih kosong.</p>
          <Link to="/" className="btn-primary">
            Jelajahi Produk
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100">
            {cart.map((item) => (
              <div key={item.id} className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3.5">
                {/* Bagian Atas (Mobile) / Kiri (Desktop): Gambar + Judul + Harga */}
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-16 h-16 object-contain rounded-xl border border-slate-100 p-1.5 bg-white shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <Link to={`/products/${item.id}`} className="text-sm font-bold text-slate-800 hover:text-indigo-600 line-clamp-2 leading-snug">
                      {item.title}
                    </Link>
                    <p className="text-xs font-extrabold text-indigo-600 mt-1">${Number(item.price).toFixed(2)}</p>
                  </div>
                </div>

                {/* Bagian Bawah (Mobile) / Kanan (Desktop): Qty Control + Tombol Hapus */}
                <div className="flex items-center justify-between sm:justify-end gap-3 pt-2.5 sm:pt-0 border-t sm:border-none border-slate-100 shrink-0">
                  <span className="text-xs text-slate-400 sm:hidden">Jumlah:</span>
                  <div className="flex items-center gap-2.5">
                    <div className="flex items-center border border-slate-200 rounded-lg bg-slate-50/50">
                      <button
                        onClick={() => updateQty(item.id, -1)}
                        aria-label="Kurangi jumlah"
                        className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-l-lg">
                        <Minus size={14} />
                      </button>
                      <span className="px-3 text-xs font-bold">{item.qty}</span>
                      <button
                        onClick={() => updateQty(item.id, 1)}
                        aria-label="Tambah jumlah"
                        className="p-1.5 text-slate-600 hover:bg-slate-100 rounded-r-lg">
                        <Plus size={14} />
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Hapus item"
                      className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg transition">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
            <h2 className="text-base font-bold text-[#0f172a] mb-4">Ringkasan Belanja</h2>
            <div className="flex justify-between text-sm text-slate-600 mb-2">
              <span>Total Item</span>
              <span className="font-semibold">{cart.reduce((s, i) => s + i.qty, 0)} pcs</span>
            </div>
            <div className="flex justify-between text-base font-extrabold text-[#0f172a] border-t border-slate-100 pt-3 mt-3 mb-6">
              <span>Total Harga</span>
              <span className="text-indigo-600">${totalPrice.toFixed(2)}</span>
            </div>
            <button onClick={handleCheckout} className="btn-primary w-full !py-3">
              {isAuthenticated ? "Checkout Sekarang" : "Login untuk Checkout"}
            </button>
          </div>
        </div>
      )}

      {/* Rekomendasi Produk Lain */}
      {!loadingRecs && recommendedProducts.length > 0 && (
        <section className="mt-14 pt-10 border-t border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-[#0f172a]">Rekomendasi Untukmu</h2>
              <p className="text-xs text-slate-500 mt-0.5">Tambahkan produk pilihan lainnya langsung ke keranjang belanja</p>
            </div>
            <Link to="/" className="text-xs font-semibold text-indigo-600 hover:underline">
              Lihat Katalog →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {recommendedProducts.map((item) => (
              <Card key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default Cart;
