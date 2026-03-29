import { getProducts } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Header";
import MobileNavbar from "@/components/MobileNavbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { Truck, ShieldCheck, RotateCcw, Headphones, ShoppingBag, Star, Zap, Percent, Flame, Sparkles, User, LayoutGrid } from "lucide-react";
import FlashSaleTimer from "@/components/FlashSaleTimer";

export default async function Home() {
  const products = await getProducts();

  const minimalistCategories = [
    { name: "Combo Offers", icon: Flame, color: "text-orange-500", bg: "bg-orange-50", href: "/category/combo-offers" },
    { name: "Winter Sale", icon: Sparkles, color: "text-blue-500", bg: "bg-blue-50", href: "/category/winter-collection" },
    { name: "Men's Fashion", icon: User, color: "text-indigo-500", bg: "bg-indigo-50", href: "/category/mens-collection" },
    { name: "Women's Fashion", icon: ShoppingBag, color: "text-pink-500", bg: "bg-pink-50", href: "/category/womens-collection" },
    { name: "Cosmetics", icon: Star, color: "text-purple-500", bg: "bg-purple-50", href: "/category/beauty-cosmetics" },
    { name: "Innerwear", icon: ShieldCheck, color: "text-red-500", bg: "bg-red-50", href: "/category/innerwear-essentials" },
    { name: "Special Offers", icon: Percent, color: "text-green-500", bg: "bg-green-50", href: "/category/special-offers" },
  ];

  const topSelling = products.filter(p => p.rating >= 4.8).slice(0, 6);
  const newArrivals = products.slice(-6).reverse();
  const under999 = products.filter(p => p.price < 1000).slice(0, 6);

  return (
    <main className="min-h-screen bg-[#F5F5F5] pb-24 lg:pb-0">
      <Header />

      {/* 1. Hero Banner - Modern Dark Style */}
      <section className="relative w-full bg-[#1a1a1a] overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <Image
            src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070"
            alt="Background Pattern"
            fill
            className="object-cover grayscale"
          />
        </div>
        {/* Subtle Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent z-0"></div>
        
        <div className="max-w-7xl mx-auto px-4 h-full flex flex-col items-start justify-center relative z-10 pt-20 pb-28 md:pt-32 md:pb-48 lg:pt-40 lg:pb-56">
          <div className="text-white space-y-4 md:space-y-6 text-left max-w-2xl">
            <div className="inline-block px-3 md:px-4 py-1 bg-[#F85606] text-white rounded-full text-[10px] md:text-xs font-black uppercase tracking-[0.2em] animate-pulse mb-2">
              Season Sale is Live!
            </div>
            <FlashSaleTimer />
            <h1 className="text-3xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-tight md:leading-none uppercase italic drop-shadow-2xl">
              WINTER <br className="hidden md:block" />
              <span className="text-[#F85606]">COLLECTION</span>
            </h1>
            <p className="text-gray-300 text-xs md:text-lg font-bold drop-shadow-lg max-w-lg">
              Get the best deals on premium winter wear and combo offers. Limited time only!
            </p>
            <div className="flex flex-wrap items-center justify-start gap-3 md:gap-4">
              <Link href="/category/winter-collection" className="bg-[#F85606] text-white px-6 md:px-10 py-2.5 md:py-4 rounded-lg md:rounded-xl font-black hover:bg-white hover:text-black transition-all shadow-xl uppercase tracking-widest text-[10px] md:text-xs">
                Explore Winter
              </Link>
              <Link href="/category/combo-offers" className="bg-white/10 backdrop-blur-md text-white border-2 border-white/20 px-6 md:px-10 py-2.5 md:py-4 rounded-lg md:rounded-xl font-black hover:bg-white hover:text-black transition-all uppercase tracking-widest text-[10px] md:text-xs">
                View Combos
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Minimalist Category Grid */}
      <section className="max-w-7xl mx-auto px-4 -mt-12 md:-mt-20 relative z-20">
        <div className="bg-white p-4 md:p-6 rounded-2xl md:rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
          <div className="grid grid-cols-4 md:grid-cols-7 gap-2 md:gap-4">
            {minimalistCategories.map((cat) => (
              <Link 
                key={cat.name} 
                href={cat.href}
                className="flex flex-col items-center gap-1.5 md:gap-3 p-1 md:p-4 rounded-xl md:rounded-2xl hover:bg-gray-50 transition-all group min-w-0"
              >
                <div className={`w-10 h-10 md:w-14 md:h-14 ${cat.bg} ${cat.color} rounded-xl md:rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm`}>
                  <cat.icon size={20} className="md:w-7 md:h-7" strokeWidth={2.5} />
                </div>
                <span className="text-[8px] md:text-[11px] font-black text-[#212121] uppercase tracking-tighter text-center leading-tight line-clamp-2">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Top Selling Products */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8 border-b-2 border-orange-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center text-[#F85606]">
              <Flame size={24} fill="currentColor" />
            </div>
            <h2 className="text-xl md:text-3xl font-black text-[#212121] uppercase tracking-tighter">Top Selling</h2>
          </div>
          <Link href="/shop" className="text-xs font-black text-[#F85606] hover:underline uppercase tracking-widest bg-orange-50 px-4 py-2 rounded-full transition-colors">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-6">
          {topSelling.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. New Arrivals */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8 border-b-2 border-blue-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600">
              <Sparkles size={24} fill="currentColor" />
            </div>
            <h2 className="text-xl md:text-3xl font-black text-[#212121] uppercase tracking-tighter">New Arrivals</h2>
          </div>
          <Link href="/shop" className="text-xs font-black text-blue-600 hover:underline uppercase tracking-widest bg-blue-50 px-4 py-2 rounded-full transition-colors">View All</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-6">
          {newArrivals.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 5. Under 999 Taka Shop */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8 border-b-2 border-green-100 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
              <Percent size={24} strokeWidth={3} />
            </div>
            <h2 className="text-xl md:text-3xl font-black text-[#212121] uppercase tracking-tighter">Under 999 Taka</h2>
          </div>
          <Link href="/shop?maxPrice=999" className="text-xs font-black text-green-600 hover:underline uppercase tracking-widest bg-green-50 px-4 py-2 rounded-full transition-colors">Shop Now</Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 md:gap-6">
          {under999.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-sm shadow-sm border border-gray-100 group">
            <div className="w-12 h-12 flex items-center justify-center text-[#F85606] mb-4 group-hover:scale-110 transition-transform">
              <Truck size={40} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-[13px] font-bold uppercase tracking-widest text-[#212121] mb-2">Reliable Delivery</h3>
              <p className="text-[11px] text-[#757575] font-medium leading-relaxed">Safe and fast home delivery across the country</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-sm shadow-sm border border-gray-100 group">
            <div className="w-12 h-12 flex items-center justify-center text-[#F85606] mb-4 group-hover:scale-110 transition-transform">
              <ShieldCheck size={40} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-[13px] font-bold uppercase tracking-widest text-[#212121] mb-2">Secure Payment</h3>
              <p className="text-[11px] text-[#757575] font-medium leading-relaxed">Supports all major mobile payment methods</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-sm shadow-sm border border-gray-100 group">
            <div className="w-12 h-12 flex items-center justify-center text-[#F85606] mb-4 group-hover:scale-110 transition-transform">
              <RotateCcw size={40} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-[13px] font-bold uppercase tracking-widest text-[#212121] mb-2">Easy Return Process</h3>
              <p className="text-[11px] text-[#757575] font-medium leading-relaxed">Return and exchange available under certain conditions</p>
            </div>
          </div>
          <div className="flex flex-col items-center text-center p-6 bg-white rounded-sm shadow-sm border border-gray-100 group">
            <div className="w-12 h-12 flex items-center justify-center text-[#F85606] mb-4 group-hover:scale-110 transition-transform">
              <Headphones size={40} strokeWidth={1.5} />
            </div>
            <div>
              <h3 className="text-[13px] font-bold uppercase tracking-widest text-[#212121] mb-2">24/7 Support</h3>
              <p className="text-[11px] text-[#757575] font-medium leading-relaxed">Contact us for help with any questions</p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <MobileNavbar />
    </main>
  );
}
