import { useState } from "react";
import { Link } from "react-router-dom";
import { Star, ShoppingCart, ArrowRight, Check } from "lucide-react";
import { useCart } from "../context/CartContext";

function Card({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1400);
  };

  return (
    <article className="group flex flex-col justify-between rounded-xl bg-white border border-[#e2e8f0] p-4 transition duration-200 hover:border-indigo-300 hover:-translate-y-1 hover:shadow-lg">
      <div>
        <Link to={`/products/${product.id}`} className="block relative overflow-hidden rounded-lg bg-white p-4 mb-3 border border-slate-100">
          <img
            className="w-full h-44 object-contain transition-transform duration-300 group-hover:scale-105"
            src={`https://wsrv.nl/?url=${encodeURIComponent(product.image)}&w=300&output=webp`}
            alt={product.title}
            width={200}
            height={176}
            loading="lazy"
            decoding="async"
          />
        </Link>

        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="text-[10px] font-semibold uppercase tracking-wider bg-indigo-50 text-indigo-600 px-2 py-0.5 rounded-md truncate">
            {product.category}
          </span>

          <div className="flex items-center gap-1 text-xs text-amber-700 font-medium shrink-0">
            <Star size={13} className="fill-amber-400 text-amber-500" />
            <span>{product.rating?.rate ?? "4.5"}</span>
            <span className="text-slate-600">({product.rating?.count ?? 12})</span>
          </div>
        </div>

        <Link to={`/products/${product.id}`}>
          <h3 className="text-[0.95rem] font-semibold mb-1.5 text-[#0f172a] line-clamp-2 group-hover:text-indigo-600 transition">{product.title}</h3>
        </Link>

        <p className="text-[0.78rem] text-[#64748b] leading-[1.45] line-clamp-2 mb-3">{product.description}</p>
      </div>

      <div className="pt-3 mt-auto border-t border-[#e2e8f0] flex items-center justify-between gap-2">
        <div>
          <span className="text-[10px] text-slate-600 block">Harga</span>
          <span className="text-sm font-extrabold text-[#4f46e5]">${Number(product.price).toFixed(2)}</span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={handleAdd}
            title="Tambah ke Keranjang"
            className={`p-2 rounded-lg transition ${
              added ? "bg-emerald-500 text-white scale-105" : "bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600"
            }`}>
            {added ? <Check size={16} /> : <ShoppingCart size={16} />}
          </button>
          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 px-3 py-2 rounded-lg transition">
            <span>Detail</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default Card;
