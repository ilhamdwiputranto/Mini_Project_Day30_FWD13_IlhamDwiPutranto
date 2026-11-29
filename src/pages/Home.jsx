import { useState, useEffect, useMemo, useCallback } from "react";
import { Search, SlidersHorizontal, AlertCircle, RotateCcw } from "lucide-react";
import Hero from "../components/Hero";
import FeaturedCard from "../components/FeaturedCard";
import Card from "../components/Card";
import Pagination from "../components/Pagination";
import { getAllProducts, getCategories, getProductsByCategory } from "../services/api";

const ITEMS_PER_PAGE = 8;

function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchCategories = useCallback(async () => {
    try {
      const data = await getCategories();
      setCategories(data);
    } catch (err) {
      console.error("Gagal memuat kategori:", err);
    }
  }, []);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = selectedCategory === "all" ? await getAllProducts() : await getProductsByCategory(selectedCategory);
      setProducts(data);
      setCurrentPage(1);
    } catch (err) {
      setError("Gagal mengambil data produk. Silakan coba lagi.");
    } finally {
      setLoading(false);
    }
  }, [selectedCategory]);

  useEffect(() => {
    fetchCategories();
  }, [fetchCategories]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleRetry = () => {
    if (categories.length === 0) {
      fetchCategories();
    }
    fetchProducts();
  };

  // Pilih produk unggulan berdasarkan rating tertinggi
  const featuredProduct = useMemo(() => {
    if (!products.length) return null;
    return [...products].sort((a, b) => (b.rating?.rate ?? 0) - (a.rating?.rate ?? 0))[0];
  }, [products]);

  const filteredProducts = useMemo(() => {
    return products.filter((item) => item.title.toLowerCase().includes(searchQuery.toLowerCase()));
  }, [products, searchQuery]);

  const totalPages = Math.ceil(filteredProducts.length / ITEMS_PER_PAGE);
  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 320, behavior: "smooth" });
  };

  return (
    <main className="container-main py-8">
      <Hero
        title="Discover Curated Products on DibiTech"
        description="Jelajahi berbagai produk pilihan berkualitas tinggi dengan penawaran terbaik dan pengiriman cepat."
        activeCategory={selectedCategory}
      />
      {/* Produk Unggulan (otomatis menyesuaikan kategori yang dipilih) */}
      {!loading && !error && !searchQuery && currentPage === 1 && <FeaturedCard product={featuredProduct} />}
      {/* Filter & Search Toolbar */}
      <section className="mb-8 flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 md:pb-0">
          <span className="flex items-center gap-1 text-xs font-semibold text-slate-500 mr-1 shrink-0">
            <SlidersHorizontal size={14} />
            Kategori:
          </span>
          <button
            onClick={() => setSelectedCategory("all")}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition shrink-0 ${
              selectedCategory === "all" ? "bg-indigo-600 text-white shadow-sm" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}>
            Semua Produk
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold capitalize transition shrink-0 ${selectedCategory === cat ? "bg-indigo-600 text-white shadow-sm" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}>
              {" "}
              {cat}{" "}
            </button>
          ))}{" "}
        </div>{" "}
        <div className="relative w-full md:w-64 shrink-0">
          {" "}
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />{" "}
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Cari nama produk..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500"
          />{" "}
        </div>{" "}
      </section>{" "}
      {/* Info Header */}{" "}
      <div className="flex items-center justify-between mb-5">
        {" "}
        <h2 className="text-xl font-bold text-[#0f172a] capitalize">
          {" "}
          {selectedCategory === "all" ? "Katalog Produk" : `Kategori: ${selectedCategory}`}
        </h2>
        {!loading && !error && (
          <span className="text-xs font-medium text-slate-500">
            Menampilkan {paginatedProducts.length} dari {filteredProducts.length} produk (Halaman {currentPage} dari {Math.max(1, totalPages)})
          </span>
        )}
      </div>
      {/* States: Loading / Error / Empty / Data Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
          {Array.from({ length: 8 }).map((_, idx) => (
            <div key={idx} className="rounded-xl bg-white border border-slate-200 p-4 animate-pulse">
              <div className="w-full h-44 bg-slate-200 rounded-lg mb-4"></div>
              <div className="h-4 bg-slate-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-slate-200 rounded w-full mb-1"></div>
              <div className="h-3 bg-slate-200 rounded w-2/3 mb-4"></div>
              <div className="h-8 bg-slate-200 rounded w-full mt-4"></div>
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="bg-rose-50 border border-rose-200 text-rose-700 rounded-2xl p-8 text-center">
          <AlertCircle className="mx-auto mb-2 text-rose-500" size={32} />
          <p className="font-semibold mb-3">{error}</p>
          <button
            onClick={handleRetry}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-rose-600 text-white text-xs font-semibold rounded-lg hover:bg-rose-700 transition">
            <RotateCcw size={14} /> Muat Ulang
          </button>
        </div>
      ) : paginatedProducts.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center">
          <p className="text-slate-500 font-medium mb-2">Produk tidak ditemukan.</p>
          <button
            onClick={() => {
              setSearchQuery("");
              setSelectedCategory("all");
            }}
            className="text-xs font-semibold text-indigo-600 hover:underline">
            Reset filter pencarian
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {paginatedProducts.map((product) => (
              <Card key={product.id} product={product} />
            ))}
          </div>

          <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange} />
        </>
      )}
    </main>
  );
}

export default Home;
