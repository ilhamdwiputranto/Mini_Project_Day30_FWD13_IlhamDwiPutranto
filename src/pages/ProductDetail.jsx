import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Star, ShoppingCart, Check, Shield, Truck, AlertCircle } from "lucide-react";
import { getProductById, getProductsByCategory } from "../services/api";
import { useCart } from "../context/CartContext";
import Card from "../components/Card";

function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchDetail = async () => {
      setLoading(true);
      setError(null);
      window.scrollTo({ top: 0, behavior: "smooth" });

      try {
        const data = await getProductById(id);
        if (!data || !data.id) {
          throw new Error("Produk tidak ditemukan.");
        }
        setProduct(data);

        // Ambil produk lain dalam kategori yang sama (akses .data dari response pagination)
        if (data.category) {
          const categoryRes = await getProductsByCategory(data.category, 1, 5);
          const categoryItems = categoryRes.data || [];
          const filtered = categoryItems.filter((item) => item.id !== data.id).slice(0, 4);
          setRelatedProducts(filtered);
        }
      } catch (err) {
        setError("Gagal memuat detail produk. Produk mungkin tidak tersedia.");
      } finally {
        setLoading(false);
      }
    };
    fetchDetail();
  }, [id]);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  if (loading) {
    return (
      <main className="container-main py-10">
        <div className="bg-white rounded-2xl border border-slate-200 p-8 animate-pulse grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="h-80 bg-slate-200 rounded-xl"></div>
          <div className="space-y-4">
            <div className="h-4 bg-slate-200 rounded w-1/4"></div>
            <div className="h-8 bg-slate-200 rounded w-3/4"></div>
            <div className="h-6 bg-slate-200 rounded w-1/3"></div>
            <div className="h-24 bg-slate-200 rounded w-full"></div>
          </div>
        </div>
      </main>
    );
  }

  if (error || !product) {
    return (
      <main className="container-main py-12">
        <div className="bg-rose-50 border border-rose-200 rounded-2xl p-8 text-center text-rose-700">
          <AlertCircle className="mx-auto mb-2" size={32} />
          <p className="font-semibold mb-4">{error}</p>
          <Link to="/" className="btn-primary">
            <ArrowLeft size={16} /> Kembali ke Marketplace
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="container-main py-8">
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-indigo-600 mb-6 transition">
        <ArrowLeft size={16} />
        Kembali ke Katalog Produk
      </Link>

      {/* Main Product Detail Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 md:p-10 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
        {/* Image Box */}
        <div className="bg-white border border-slate-100 rounded-2xl p-8 flex items-center justify-center">
          <img src={product.image} alt={product.title} className="max-h-80 object-contain" />
        </div>

        {/* Info Box */}
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider bg-indigo-50 text-indigo-600 px-3 py-1 rounded-full mb-3">
            {product.category}
          </span>

          <h1 className="text-2xl md:text-3xl font-extrabold text-[#0f172a] leading-snug mb-3">{product.title}</h1>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-1 text-sm font-semibold text-amber-500 bg-amber-50 px-2.5 py-1 rounded-lg">
              <Star size={15} className="fill-amber-400 text-amber-400" />
              <span>{product.rating?.rate ?? "4.8"}</span>
            </div>
            <span className="text-xs text-slate-500">({product.rating?.count ?? 120} ulasan terverifikasi)</span>
          </div>

          <div className="text-3xl font-extrabold text-[#4f46e5] mb-6">${Number(product.price).toFixed(2)}</div>

          <p className="text-sm text-slate-600 leading-relaxed mb-8 border-t border-b border-slate-100 py-5">{product.description}</p>

          <div className="flex flex-col sm:flex-row gap-3 mb-8">
            <button onClick={handleAdd} className={`btn-primary !py-3 !px-6 flex-1 ${added ? "!bg-emerald-600" : ""}`}>
              {added ? (
                <>
                  <Check size={18} />
                  <span>Ditambahkan ke Keranjang</span>
                </>
              ) : (
                <>
                  <ShoppingCart size={18} />
                  <span>Tambah ke Keranjang</span>
                </>
              )}
            </button>
            <Link
              to="/cart"
              className="px-6 py-3 rounded-xl border border-slate-300 text-sm font-semibold text-slate-700 hover:bg-slate-50 text-center transition">
              Lihat Keranjang
            </Link>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs text-slate-500">
            <div className="flex items-center gap-2">
              <Shield size={16} className="text-indigo-500 shrink-0" />
              <span>Garansi Resmi DibiTech</span>
            </div>
            <div className="flex items-center gap-2">
              <Truck size={16} className="text-indigo-500 shrink-0" />
              <span>Pengiriman Cepat & Aman</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products Section */}
      {relatedProducts.length > 0 && (
        <section className="mt-14 pt-10 border-t border-slate-200">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-[#0f172a]">Produk Terkait</h2>
              <p className="text-xs text-slate-500 mt-0.5 capitalize">Rekomendasi lainnya dalam kategori {product.category}</p>
            </div>
            <Link to="/" className="text-xs font-semibold text-indigo-600 hover:underline">
              Lihat Semua →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {relatedProducts.map((item) => (
              <Card key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default ProductDetail;
