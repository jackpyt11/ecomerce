import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Star, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { getProduct } from "@/lib/products";
import Header from "@/components/Header";
import MobileNavbar from "@/components/MobileNavbar";
import ProductActions from "@/components/ProductActions";
import Footer from "@/components/Footer";
import { cn } from "@/lib/utils";
import { notFound } from "next/navigation";
import { MessageSquare, ThumbsUp, Camera } from "lucide-react";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  const isInnerwear = product.category?.toLowerCase().includes('innerwear') || 
                     product.category?.toLowerCase().includes('essential');

  const dummyReviews = [
    { name: "Sabbir Ahmed", rating: 5, date: "2 days ago", comment: "অসাধারণ কাপড়, একদম ছবির মতোই। ডেলিভারি খুব দ্রুত হয়েছে। ধন্যবাদ জননী মার্ট!", images: [] },
    { name: "Mst. Rokeya", rating: 5, date: "1 week ago", comment: "খুবই সুন্দর এবং আরামদায়ক। সাইজ একদম ঠিকঠাক মিলেছে।", images: [] },
    { name: "Anisur Rahman", rating: 4, date: "2 weeks ago", comment: "কোয়ালিটি অনেক ভালো। দাম অনুযায়ী বেশ প্রিমিয়াম।", images: [] },
  ];

  return (
    <main className="min-h-screen bg-white pb-24 lg:pb-0">
      <Header />

      <div className="max-w-7xl mx-auto px-4 py-6 md:py-12">
        {/* Discrete Packaging Banner for Innerwear */}
        {isInnerwear && (
          <div className="mb-8 p-4 bg-orange-50 border-2 border-dashed border-[#F85606] rounded-xl flex items-center gap-4 animate-pulse">
            <div className="w-12 h-12 bg-[#F85606] rounded-full flex items-center justify-center text-white shrink-0 shadow-lg shadow-orange-200">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4 className="text-sm font-black text-[#212121] uppercase tracking-widest">Discrete & Private Packaging</h4>
              <p className="text-[11px] text-orange-800 font-bold">১০০% গোপনীয়তা রক্ষা করা হবে। প্যাকেটের গায়ে পণ্যের নাম লেখা থাকবে না।</p>
            </div>
          </div>
        )}

        {/* Breadcrumbs */}
        <div className="hidden md:flex items-center gap-2 text-[10px] font-bold text-gray-400 mb-8 uppercase tracking-widest">
          <Link href="/" className="hover:text-accent-orange">Home</Link>
          <span>/</span>
          <Link href={`/category/${product.category.toLowerCase()}`} className="hover:text-accent-orange">{product.category}</Link>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        {/* Back Button Mobile */}
        <Link 
          href="/"
          className="md:hidden inline-flex items-center gap-1 text-xs font-bold text-gray-500 mb-6"
        >
          <ChevronLeft size={16} />
          Back
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16">
          {/* Left: Product Images */}
          <div className="lg:col-span-7">
            <div className="relative aspect-[4/5] w-full bg-gray-50 rounded-lg overflow-hidden border border-border-grey">
              <Image
                src={product.image || "/placeholder.png"}
                alt={product.name}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 800px"
              />
              {product.discount > 0 && (
                <div className="absolute top-4 left-4 bg-accent-orange text-white font-black px-4 py-1.5 rounded-md text-xs shadow-lg uppercase tracking-widest">
                  ৳{product.discount} ছাড়
                </div>
              )}
            </div>
          </div>

          {/* Right: Product Details */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-accent-orange text-xs font-black uppercase tracking-widest">
                {product.category}
              </span>
              <h2 className="text-2xl md:text-4xl font-black text-gray-900 leading-tight tracking-tighter uppercase">
                {product.name}
              </h2>
              
              <div className="flex items-center gap-3 mt-1">
                <div className="flex items-center text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={cn("fill-current", i >= Math.floor(product.rating) && "text-gray-200")}
                    />
                  ))}
                </div>
                <span className="text-xs text-gray-400 font-bold uppercase">({product.rating} Reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-4 py-6 border-y border-border-grey">
              <span className="text-accent-orange text-3xl md:text-5xl font-black tracking-tighter">
                ৳{product.price}
              </span>
              {product.oldPrice > product.price && (
                <span className="text-gray-300 text-xl line-through font-bold">
                  ৳{product.oldPrice}
                </span>
              )}
            </div>

            {product.highlights && product.highlights.length > 0 && (
              <div className="bg-orange-50/60 border border-orange-100 rounded-xl p-5 space-y-3">
                <h4 className="text-[11px] font-black text-[#212121] uppercase tracking-[0.2em]">Key Highlights</h4>
                <ul className="space-y-2">
                  {product.highlights.slice(0, 5).map((point: string, idx: number) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-gray-700 font-medium leading-relaxed">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F85606] flex-shrink-0"></span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <p className="text-gray-500 text-sm leading-relaxed font-medium">
              {product.description}
            </p>

            {/* Product Actions (Size, Cart, Quick Order) */}
            <ProductActions product={product} />

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {[
                { icon: Truck, label: "Fast Delivery" },
                { icon: ShieldCheck, label: "Quality Check" },
                { icon: RotateCcw, label: "7 Days Return" }
              ].map((badge, i) => (
                <div key={i} className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-lg border border-border-grey">
                  <badge.icon size={20} className="text-gray-400" />
                  <span className="text-[10px] font-black text-gray-600 uppercase text-center leading-tight tracking-tighter">
                    {badge.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 pt-16 border-t border-gray-100">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
            <div>
              <h3 className="text-2xl font-black uppercase tracking-tighter text-[#212121]">Customer Reviews</h3>
              <div className="flex items-center gap-4 mt-2">
                <div className="flex items-center text-yellow-400">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={18} className="fill-current" />
                  ))}
                </div>
                <span className="text-sm font-black text-[#F85606] uppercase tracking-widest">4.9 Average Rating</span>
              </div>
            </div>
            <button className="flex items-center justify-center gap-2 bg-[#F85606] text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-[10px] shadow-lg shadow-orange-100 hover:bg-[#E04D05] transition-all">
              <MessageSquare size={16} />
              Write a Review
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Review List */}
            <div className="lg:col-span-2 space-y-6">
              {dummyReviews.map((review, i) => (
                <div key={i} className="bg-gray-50 p-6 md:p-8 rounded-3xl border border-gray-100">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center font-black text-[#F85606] border border-gray-100 shadow-sm">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-[#212121]">{review.name}</h4>
                        <p className="text-[10px] text-gray-400 font-bold uppercase">{review.date}</p>
                      </div>
                    </div>
                    <div className="flex items-center text-yellow-400">
                      {[...Array(5)].map((_, idx) => (
                        <Star key={idx} size={12} className={cn("fill-current", idx >= review.rating && "text-gray-200")} />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 font-medium leading-relaxed">{review.comment}</p>
                  <div className="mt-4 flex items-center gap-4">
                    <button className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-gray-400 hover:text-[#F85606] transition-colors">
                      <ThumbsUp size={14} />
                      Helpful
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Review Summary / Photos */}
            <div className="space-y-6">
              <div className="bg-[#212121] text-white p-8 rounded-3xl shadow-xl">
                <h4 className="text-sm font-black uppercase tracking-widest mb-6">Review Summary</h4>
                <div className="space-y-4">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div key={star} className="flex items-center gap-4">
                      <span className="text-[10px] font-black w-4">{star}</span>
                      <div className="flex-grow h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-[#F85606]" 
                          style={{ width: star === 5 ? '85%' : star === 4 ? '10%' : '2%' }}
                        />
                      </div>
                      <span className="text-[10px] font-black text-gray-400 w-8">{star === 5 ? '85%' : star === 4 ? '10%' : '2%'}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm">
                <h4 className="text-sm font-black uppercase tracking-widest text-[#212121] mb-4">Customer Photos</h4>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((_, i) => (
                    <div key={i} className="aspect-square bg-gray-50 rounded-xl border border-gray-100 flex items-center justify-center text-gray-300">
                      <Camera size={20} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />

      <MobileNavbar />
    </main>
  );
}
