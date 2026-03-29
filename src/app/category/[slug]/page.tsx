"use client";

import React, { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { getProducts } from "@/lib/products";
import { Product } from "@/types";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNavbar from "@/components/MobileNavbar";
import { Filter, ChevronDown, SortAsc, SortDesc } from "lucide-react";

export default function CategoryPage() {
  const params = useParams();
  const slug = params.slug as string;
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState("default");
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [selectedSize, setSelectedSize] = useState("All");

  const categoryName = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      const data = await getProducts();
      const filtered = data.filter((p) => 
        p.category.toLowerCase().replace(/ /g, "-") === slug.toLowerCase() ||
        p.category.toLowerCase().includes(slug.toLowerCase().replace(/-/g, " "))
      );
      setAllProducts(filtered);
      setProducts(filtered);
      setLoading(false);
    };

    fetchProducts();
  }, [slug]);

  useEffect(() => {
    let result = [...allProducts];

    // Filter by Price
    result = result.filter(p => p.price >= priceRange.min && p.price <= priceRange.max);

    // Filter by Size (if size exists in product)
    if (selectedSize !== "All") {
      result = result.filter(p => p.sizes?.includes(selectedSize));
    }

    // Sorting
    if (sortBy === "low-high") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "high-low") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "newest") {
      result.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
    }

    setProducts(result);
  }, [sortBy, priceRange, selectedSize, allProducts]);

  return (
    <main className="min-h-screen bg-[#F5F5F5] pb-20 lg:pb-0">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Category Header */}
        <div className="bg-white p-6 rounded-2xl shadow-sm mb-6 border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl md:text-3xl font-black uppercase tracking-tighter">
              Category: <span className="text-[#F85606]">{categoryName}</span>
            </h1>
            <p className="text-xs font-bold text-gray-400 mt-1 uppercase tracking-widest">
              {products.length} Products Found
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative group">
              <select 
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-gray-50 border border-gray-200 text-[#212121] text-[10px] font-black uppercase tracking-widest px-4 py-2.5 pr-8 rounded-xl focus:outline-none focus:border-[#F85606] cursor-pointer"
              >
                <option value="default">Default Sorting</option>
                <option value="low-high">Price: Low to High</option>
                <option value="high-low">Price: High to Low</option>
                <option value="newest">New Arrivals</option>
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-gray-400" />
            </div>

            <button className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-4 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-[#212121] hover:border-[#F85606] transition-colors">
              <Filter size={14} />
              Filter
            </button>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filter */}
          <aside className="lg:w-64 space-y-6 hidden lg:block">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#212121] mb-4">Price Range</h3>
              <div className="space-y-4">
                <input 
                  type="range" 
                  min="0" 
                  max="10000" 
                  step="100"
                  value={priceRange.max}
                  onChange={(e) => setPriceRange({...priceRange, max: parseInt(e.target.value)})}
                  className="w-full accent-[#F85606]"
                />
                <div className="flex items-center justify-between text-[10px] font-black text-gray-500 uppercase">
                  <span>৳0</span>
                  <span>৳{priceRange.max}</span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
              <h3 className="text-xs font-black uppercase tracking-widest text-[#212121] mb-4">Select Size</h3>
              <div className="flex flex-wrap gap-2">
                {["All", "S", "M", "L", "XL", "XXL"].map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-2 rounded-lg text-[10px] font-black transition-all ${
                      selectedSize === size 
                      ? 'bg-[#F85606] text-white shadow-lg shadow-orange-100' 
                      : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-grow">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F85606]"></div>
              </div>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-gray-100">
                <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Filter size={32} className="text-gray-300" />
                </div>
                <h3 className="text-sm font-black uppercase tracking-widest text-[#212121]">No products found</h3>
                <p className="text-xs text-gray-400 font-medium mt-1">Try adjusting your filters to find what you're looking for.</p>
                <button 
                  onClick={() => {
                    setPriceRange({ min: 0, max: 10000 });
                    setSelectedSize("All");
                    setSortBy("default");
                  }}
                  className="mt-6 px-8 py-3 bg-[#F85606] text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-orange-100"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      <Footer />
      <MobileNavbar />
    </main>
  );
}
