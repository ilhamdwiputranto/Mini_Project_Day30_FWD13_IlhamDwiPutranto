import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart, ArrowRight, Award, Check } from "lucide-react";
import { useCart } from "../context/CartContext";

function FeaturedCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  if (!product) return null;

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <section className="mb-10">
      <div className="flex items-center gap-2 mb-4">
        <Award className="text-indigo-600" size={22} />
        <h2 className="text-xl font-bold text-[#0f172a]">Produk Unggulan</h2>
      </div>

      <div className="flex flex-col md:flex-row gap-6 md:gap-8 bg-[#0f172a] rounded-2xl p-6 md:p-8 border border-[#1e293b] shadow-lg items-center">
        <Link
          to={`/products/${product.id}`}
          className="w-full md:w-[40%] h-64 bg-white rounded-xl p-6 flex items-center justify-center overflow-hidden group">
          <img
            src={`https://wsrv.nl/?url=${encodeURIComponent(product.image)}&w=500&output=webp`}
            alt={product.title}
            width={256}
            height={256}
            className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="w-full md:w-[60%] flex flex-col justify-center items-start">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="inline-flex items-center gap-1 text-xs font-semibold bg-amber-500/20 text-amber-300 border border-amber-400/30 px-2.5 py-1 rounded-full">
              <Star size={13} className="fill-amber-400 text-amber-400" />
              Top Rated ({product.rating?.rate ?? "4.9"})
            </span>
            <span className="text-xs font-semibold uppercase tracking-wider bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 px-2.5 py-1 rounded-full">
              {product.category}
            </span>
          </div>

          <Link to={`/products/${product.id}`}>
            <h3 className="text-xl md:text-2xl font-bold mb-3 text-white hover:text-indigo-300 transition leading-snug">{product.title}</h3>
          </Link>

          <p className="text-sm text-[#94a3b8] mb-5 line-clamp-3 leading-relaxed">{product.description}</p>

          <div className="text-2xl font-extrabold text-indigo-400 mb-6">${Number(product.price).toFixed(2)}</div>

          <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
            <Link to={`/products/${product.id}`} className="btn-primary !py-2.5 !px-5">
              <span>Lihat Detail</span>
              <ArrowRight size={15} />
            </Link>
            <button
              onClick={handleAdd}
              className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition ${
                added ? "bg-emerald-600 border-emerald-500 text-white" : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700"
              }`}>
              {added ? (
                <>
                  <Check size={16} />
                  <span>Ditambahkan</span>
                </>
              ) : (
                <>
                  <ShoppingCart size={16} />
                  <span>Tambah ke Keranjang</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedCard;
