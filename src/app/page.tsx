import { getProducts } from "@/lib/products";
import Header from "@/components/Header";
import MobileNavbar from "@/components/MobileNavbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2, ShoppingCart, Clock3, TicketPercent, ShieldCheck, Truck, RotateCcw, Play } from "lucide-react";
import FlashSaleTimer from "@/components/FlashSaleTimer";

export default async function Home() {
  const products = await getProducts();
  const bestSelling = products.slice(0, 8);
  const completeSet = products.slice(0, 4);
  const heroProduct = products[0];

  return (
    <main className="min-h-screen bg-[#F3F6FB] pb-24 lg:pb-0">
      <Header />

      <section className="max-w-7xl mx-auto px-4 pt-0">
        <div className="relative overflow-hidden rounded-3xl md:rounded-[44px] rounded-bl-[72px] bg-[#0A0F1C] shadow-[0_35px_90px_rgba(10,15,28,0.45)] border border-white/10 group">
          {/* Animated Background Elements */}
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#1B63D1] opacity-[0.15] blur-[120px] rounded-full animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-[#1B63D1] opacity-[0.1] blur-[100px] rounded-full"></div>
          
          {/* Floating Badge */}
          <div className="absolute top-4 md:top-6 left-0 z-20">
            <div className="bg-[#F85606] text-white px-4 md:px-6 py-1 md:py-1.5 rounded-r-full font-black text-[8px] md:text-[10px] uppercase tracking-[0.2em] shadow-lg animate-bounce duration-1000">
              Limited Offer
            </div>
          </div>

          <div className="relative px-5 md:px-10 py-8 md:py-10">
            <div className="mt-2 md:mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6">
                <h1 className="text-white text-4xl md:text-6xl font-black tracking-tight leading-[1.05]">
                  Comfort that lasts <br className="hidden md:block" />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-[#1B63D1]">all day.</span>
                </h1>

                <div className="mt-6 flex flex-wrap gap-3">
                  {["Free returns 7 days", "Cotton-rich fabric", "Ships in 24h"].map((t) => (
                    <div key={t} className="flex items-center gap-2 bg-white/5 backdrop-blur-sm border border-white/10 px-3 py-1.5 rounded-full transition-all hover:bg-white/10 hover:border-white/20">
                      <CheckCircle2 size={14} className="text-[#1B63D1]" />
                      <p className="text-white/80 text-[11px] font-bold uppercase tracking-wider">{t}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-5">
                  <Link
                    href="#products"
                    className="group/btn relative inline-flex items-center justify-center gap-3 bg-[#1B63D1] hover:bg-[#215fbe] transition-all text-white px-10 py-4 rounded-full font-black text-sm overflow-hidden shadow-[0_15px_35px_rgba(27,99,209,0.4)] active:scale-95 animate-[pulse_3s_infinite]"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
                    <ShoppingCart size={18} />
                    Buy Now
                  </Link>
                  <div className="flex flex-col">
                    <p className="text-white font-black text-sm">Trusted by 5400+ Customer</p>
                    <div className="flex items-center gap-1 mt-1">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="w-3 h-3 bg-yellow-400 rounded-full flex items-center justify-center text-[8px]">★</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="relative">
                  {/* Outer Glow for Image */}
                  <div className="absolute -inset-4 bg-[#1B63D1] opacity-20 blur-3xl rounded-full animate-pulse"></div>
                  
                  <div className="relative overflow-hidden rounded-3xl md:rounded-[40px] border border-white/10 bg-white/5 shadow-2xl transition-transform hover:scale-[1.02] duration-500">
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1C] via-transparent to-transparent opacity-60"></div>
                    <div className="relative aspect-[16/10]">
                      <Image
                        src={
                          heroProduct?.image ||
                          "https://images.unsplash.com/photo-1523381294911-8d3cead13475?q=80&w=1600&auto=format&fit=crop"
                        }
                        alt={heroProduct?.name || "Featured Product"}
                        fill
                        className="object-cover"
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        priority
                      />
                    </div>
                    {/* Floating Badge on Image */}
                    <div className="absolute bottom-3 left-3 md:bottom-4 md:left-4 bg-[#0A0F1C]/80 backdrop-blur-md border border-white/10 px-3 py-1.5 md:px-4 md:py-2 rounded-xl md:rounded-2xl">
                      <p className="text-white/60 text-[8px] md:text-[10px] font-black uppercase tracking-widest">Premium Quality</p>
                      <p className="text-white font-black text-[10px] md:text-xs">100% Authentic</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-4">
              <div className="lg:col-span-8 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5 group/timer transition-colors hover:bg-white/[0.05]">
                <div className="flex items-center gap-2 text-white/90 font-black uppercase tracking-widest text-[10px]">
                  <Clock3 size={16} className="text-[#1B63D1]" />
                  Countdown
                </div>
                <div className="flex-1 text-white/70 text-xs font-bold uppercase tracking-wider">
                  Sale ends soon
                </div>
                <div className="bg-[#0E1426]/80 border border-white/10 rounded-xl px-4 py-2.5 shadow-inner">
                  <FlashSaleTimer />
                </div>
              </div>
              <div id="coupons" className="lg:col-span-4 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl p-4 md:p-5 flex items-center justify-between gap-4 transition-colors hover:bg-white/[0.05]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1B63D1] text-white flex items-center justify-center shadow-[0_8px_20px_rgba(27,99,209,0.3)]">
                    <TicketPercent size={18} />
                  </div>
                  <div>
                    <p className="text-white/60 font-black uppercase tracking-widest text-[10px]">Coupon</p>
                    <p className="text-white font-black text-sm">Extra ৳30 off</p>
                  </div>
                </div>
                <div className="group/code relative">
                  <div className="absolute -inset-1 bg-[#1B63D1] opacity-30 group-hover:opacity-100 blur rounded-xl transition-opacity animate-pulse"></div>
                  <div className="relative px-3 py-2 rounded-xl bg-[#0A0F1C] text-white text-[11px] font-black uppercase tracking-widest border border-white/20">
                    NOKSHA30
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="max-w-7xl mx-auto px-4 py-12 md:py-16 bg-[#0A0F1C]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
          <div>
            <p className="text-white/60 text-[11px] font-black uppercase tracking-[0.25em]">Best Deals</p>
            <h2 className="text-white text-2xl md:text-4xl font-black tracking-tight mt-1">Featured Products</h2>
          </div>
          <Link
            href="/category"
            className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors text-white text-[11px] font-black uppercase tracking-widest border border-white/10 w-fit"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {products.slice(0, 12).map((p) => {
            const discountPercent =
              p.oldPrice > p.price && p.oldPrice > 0 ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
            return (
              <div
                key={p.id}
                className="group relative bg-[#F7FAFF] rounded-2xl overflow-hidden border border-[#DDE8FF] shadow-[0_12px_24px_rgba(0,0,0,0.18)]"
              >
                {discountPercent > 0 && (
                  <div className="absolute top-3 left-3 z-20 bg-[#0A0F1C] text-white text-[10px] font-black px-3 py-1.5 rounded-full border border-black/10">
                    -{discountPercent}% OFF
                  </div>
                )}

                <Link href={`/product/${p.id}`} className="block">
                  <div className="relative aspect-[1/1] bg-[#EEF4FF] overflow-hidden">
                    <Image
                      src={p.image || "/placeholder.png"}
                      alt={p.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-700"
                      sizes="(max-width: 768px) 50vw, 25vw"
                    />
                  </div>
                </Link>

                <div className="p-4">
                  <Link href={`/product/${p.id}`}>
                    <h3 className="text-[#0A0F1C] font-black text-[12px] md:text-sm leading-snug line-clamp-2 min-h-[2.5rem]">
                      {p.name}
                    </h3>
                  </Link>
                  <div className="mt-3 flex items-end justify-between gap-3">
                    <div className="space-y-0.5">
                      {p.oldPrice > p.price && (
                        <p className="text-[11px] text-gray-400 line-through font-bold">৳{p.oldPrice}</p>
                      )}
                      <p className="text-[#0A0F1C] text-lg font-black">৳{p.price}</p>
                    </div>
                    <Link
                      href={`/product/${p.id}`}
                      className="inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#1B63D1] hover:bg-[#215fbe] transition-colors text-white text-[11px] font-black uppercase tracking-widest shadow-[0_10px_18px_rgba(27,99,209,0.25)]"
                    >
                      BUY NOW
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-10 md:py-14">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-[#0A0F1C]/60 text-[11px] font-black uppercase tracking-[0.25em]">Hot Picks</p>
            <h2 className="text-[#0A0F1C] text-2xl md:text-4xl font-black tracking-tight mt-1">Best Selling Product</h2>
          </div>
          <Link
            href="/category"
            className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-[#F7FAFF] border border-[#DDE8FF] hover:border-[#1B63D1]/40 transition-colors text-[#0A0F1C] text-[11px] font-black uppercase tracking-widest shadow-sm"
          >
            View More
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6">
          {bestSelling.map((p) => {
            const discountPercent =
              p.oldPrice > p.price && p.oldPrice > 0 ? Math.round(((p.oldPrice - p.price) / p.oldPrice) * 100) : 0;
            return (
            <div key={p.id} className="group bg-[#F7FAFF] rounded-2xl overflow-hidden border border-[#DDE8FF] shadow-sm hover:shadow-md transition-shadow">
                <div className="relative">
                  {discountPercent > 0 && (
                    <div className="absolute top-3 left-3 z-20 bg-[#0A0F1C] text-white text-[10px] font-black px-3 py-1.5 rounded-full">
                      -{discountPercent}% OFF
                    </div>
                  )}
                  <Link href={`/product/${p.id}`} className="block">
                    <div className="relative aspect-[1/1] bg-[#EEF4FF] overflow-hidden">
                      <Image
                        src={p.image || "/placeholder.png"}
                        alt={p.name}
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        sizes="(max-width: 768px) 50vw, 25vw"
                      />
                    </div>
                  </Link>
                </div>

                <div className="p-4">
                  <Link href={`/product/${p.id}`}>
                    <h3 className="text-[#0A0F1C] font-black text-[12px] md:text-sm leading-snug line-clamp-2 min-h-[2.5rem]">
                      {p.name}
                    </h3>
                  </Link>
                  <div className="mt-3 flex items-end justify-between gap-3">
                    <div className="space-y-0.5">
                      {p.oldPrice > p.price && (
                        <p className="text-[11px] text-gray-400 line-through font-bold">৳{p.oldPrice}</p>
                      )}
                      <p className="text-[#0A0F1C] text-lg font-black">৳{p.price}</p>
                    </div>
                    <Link
                      href={`/product/${p.id}`}
                      className="inline-flex items-center justify-center px-4 py-3 rounded-xl bg-[#1B63D1] hover:bg-[#215fbe] transition-colors text-white text-[11px] font-black uppercase tracking-widest shadow-[0_10px_18px_rgba(27,99,209,0.25)]"
                    >
                      BUY NOW
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 py-12 md:py-16">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <p className="text-white/60 text-[11px] font-black uppercase tracking-[0.25em]">Video</p>
              <h2 className="text-white text-2xl md:text-4xl font-black tracking-tight mt-1">Breathable Fashion</h2>
            </div>
            <Link
              href="#products"
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors text-white text-[11px] font-black uppercase tracking-widest border border-white/10 w-fit"
            >
              Explore
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "https://www.youtube.com/embed/dQw4w9WgXcQ",
              "https://www.youtube.com/embed/ysz5S6PUM-U",
            ].map((src) => (
              <div key={src} className="rounded-3xl overflow-hidden border border-white/10 bg-white/5">
                <div className="relative aspect-[16/9]">
                  <iframe
                    src={src}
                    title="Product Video"
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 bg-[#F7FAFF] rounded-3xl border border-[#DDE8FF] p-8 shadow-sm">
            <p className="text-[#0A0F1C]/60 text-[11px] font-black uppercase tracking-[0.25em]">About</p>
            <h2 className="text-[#0A0F1C] text-2xl md:text-4xl font-black tracking-tight mt-2">About NokshaBari</h2>
            <p className="text-gray-600 text-sm md:text-base font-medium leading-relaxed mt-4">
              নকশা, ঐতিহ্য আর আধুনিক ডিজাইনের নিখুঁত কম্বিনেশন। আমরা দিই প্রিমিয়াম কোয়ালিটি প্রোডাক্ট, সেরা প্রাইসিং এবং দ্রুত ডেলিভারি।
            </p>

            <div className="mt-6 space-y-3">
              {[
                "Authentic design with premium finish",
                "Cash on delivery available",
                "Fast delivery & secure packaging",
                "Easy exchange policy (conditions apply)",
              ].map((t) => (
                <div key={t} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#1B63D1] mt-0.5" />
                  <p className="text-[#0A0F1C] text-sm font-semibold">{t}</p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                href="#products"
                className="inline-flex items-center justify-center px-6 py-4 rounded-2xl bg-[#1B63D1] hover:bg-[#215fbe] transition-colors text-white font-black uppercase tracking-widest text-xs"
              >
                Shop Now
              </Link>
              <Link
                href="/register"
                className="inline-flex items-center justify-center px-6 py-4 rounded-2xl bg-[#F7FAFF] border border-[#DDE8FF] hover:border-[#1B63D1]/40 transition-colors text-[#0A0F1C] font-black uppercase tracking-widest text-xs"
              >
                Register
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            {[
              { icon: Truck, title: "Fast Delivery", desc: "সারা দেশে দ্রুত ডেলিভারি" },
              { icon: ShieldCheck, title: "Secure Payment", desc: "Cash on delivery available" },
              { icon: RotateCcw, title: "Easy Return", desc: "কন্ডিশন অনুযায়ী এক্সচেঞ্জ" },
              { icon: Play, title: "Original Video", desc: "প্রোডাক্ট ভিডিও দেখুন" },
            ].map((b) => (
              <div key={b.title} className="bg-[#F7FAFF] rounded-3xl border border-[#DDE8FF] p-6 shadow-sm flex items-center gap-5">
                <div className="w-12 h-12 rounded-2xl bg-[#1B63D1] text-white flex items-center justify-center flex-shrink-0">
                  <b.icon size={22} />
                </div>
                <div>
                  <p className="text-[#0A0F1C] font-black uppercase tracking-widest text-[11px]">{b.title}</p>
                  <p className="text-gray-600 text-sm font-medium mt-1">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0A0F1C]">
        <div className="max-w-7xl mx-auto px-4 py-10 md:py-12 text-center">
          <p className="text-white/70 text-[11px] font-black uppercase tracking-[0.25em]">Trust</p>
          <h3 className="text-white text-xl md:text-3xl font-black tracking-tight mt-2">Trusted by 5,400+ Happy Customers</h3>
          <p className="text-white/60 text-sm font-medium mt-3 max-w-2xl mx-auto">
            রিয়েল কাস্টমার রিভিউ, দ্রুত ডেলিভারি এবং প্রিমিয়াম কোয়ালিটির জন্য আমাদের উপর আস্থা রাখেন হাজারো গ্রাহক।
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 py-12 md:py-16">
        <div className="bg-[#F7FAFF] rounded-3xl border border-[#DDE8FF] p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[#0A0F1C]/60 text-[11px] font-black uppercase tracking-[0.25em]">Bundle</p>
              <h2 className="text-[#0A0F1C] text-2xl md:text-4xl font-black tracking-tight mt-1">Complete The Set</h2>
            </div>
            <Link
              href="#products"
              className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-[#1B63D1] hover:bg-[#215fbe] transition-colors text-white text-[11px] font-black uppercase tracking-widest"
            >
              Shop Set
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {completeSet.map((p) => (
              <Link key={p.id} href={`/product/${p.id}`} className="group rounded-2xl overflow-hidden border border-[#DDE8FF] bg-[#F7FAFF]">
                <div className="relative aspect-[1/1] bg-[#EEF4FF]">
                  <Image
                    src={p.image || "/placeholder.png"}
                    alt={p.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 50vw, 25vw"
                  />
                </div>
                <div className="p-4">
                  <p className="text-[#0A0F1C] font-black text-[11px] uppercase tracking-tight line-clamp-1">{p.name}</p>
                  <p className="text-[#1B63D1] font-black text-base mt-2">৳{p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-12 md:pb-16">
        <div className="bg-[#0A0F1C] rounded-3xl p-6 md:p-10 border border-white/10 overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(700px_circle_at_20%_20%,rgba(27,99,209,0.35),transparent_55%)]"></div>
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-white/70 text-[11px] font-black uppercase tracking-[0.25em]">Delivery</p>
              <h3 className="text-white text-2xl md:text-3xl font-black tracking-tight mt-2">BUY 2 item to get free delivery</h3>
              <p className="text-white/70 text-sm font-medium mt-2">শর্ত প্রযোজ্য। নির্দিষ্ট ক্যাটাগরিতে অফার প্রযোজ্য হতে পারে।</p>
            </div>
            <Link
              href="#products"
              className="inline-flex items-center justify-center px-6 py-4 rounded-2xl bg-[#1B63D1] hover:bg-[#215fbe] transition-colors text-white font-black uppercase tracking-widest text-xs shadow-[0_18px_40px_rgba(27,99,209,0.25)] w-full md:w-auto"
            >
              Shop Now
            </Link>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-12 md:pb-16">
        <div className="bg-[#F7FAFF] rounded-3xl border border-[#DDE8FF] p-6 md:p-8 shadow-sm">
          <div className="flex items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-[#0A0F1C]/60 text-[11px] font-black uppercase tracking-[0.25em]">Categories</p>
              <h2 className="text-[#0A0F1C] text-2xl md:text-4xl font-black tracking-tight mt-1">Our Collections</h2>
            </div>
            <Link
              href="/category"
            className="inline-flex items-center justify-center px-5 py-3 rounded-2xl bg-[#F7FAFF] border border-[#DDE8FF] hover:border-[#1B63D1]/40 transition-colors text-[#0A0F1C] text-[11px] font-black uppercase tracking-widest"
            >
              View All
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
            {[
              { name: "ছেলেদের পোশাক", href: "#mens" },
              { name: "মেয়েদের পোশাক", href: "#womens" },
              { name: "কাপল এন্ড কম্বো", href: "#couple" },
              { name: "ইলেকট্রনিক্স এবং গ্যাজেট", href: "#electronics" },
              { name: "গৃহ সামগ্রী", href: "#home" },
              { name: "ব্যাগ কালেকশন", href: "#bags" },
              { name: "জুয়েলারি এন্ড এক্সেসরিজ", href: "#jewelry" },
              { name: "Special Offer", href: "#products" },
            ].map((c) => (
              <Link
                key={c.name}
                href={c.href}
                className="rounded-2xl border border-[#DDE8FF] bg-[#EEF4FF] hover:bg-[#F7FAFF] hover:border-[#1B63D1]/30 transition-colors p-5"
              >
                <p className="text-[#0A0F1C] font-black text-[11px] uppercase tracking-widest line-clamp-2">{c.name}</p>
                <p className="text-gray-500 text-xs font-medium mt-2">Explore now</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 pb-12 md:pb-20">
        <div className="bg-[#0A0F1C] rounded-3xl p-6 md:p-10 border border-white/10 overflow-hidden relative">
          <div className="absolute inset-0 bg-[radial-gradient(900px_circle_at_20%_20%,rgba(27,99,209,0.22),transparent_55%),linear-gradient(180deg,rgba(255,255,255,0.06),transparent_35%)]"></div>
          <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <p className="text-white/70 text-[11px] font-black uppercase tracking-[0.25em]">Exclusive</p>
              <h3 className="text-white text-2xl md:text-3xl font-black tracking-tight mt-2">Register now & get ৳150 Discount</h3>
              <p className="text-white/65 text-sm font-medium mt-2">নতুন অ্যাকাউন্ট খুললেই কুপন ছাড়।</p>
            </div>
            <Link
              href="/register"
              className="inline-flex items-center justify-center px-6 py-4 rounded-2xl bg-[#1B63D1] hover:bg-[#215fbe] transition-colors text-white font-black uppercase tracking-widest text-xs shadow-[0_18px_40px_rgba(27,99,209,0.25)] w-full md:w-auto"
            >
              Register
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <MobileNavbar />
    </main>
  );
}
