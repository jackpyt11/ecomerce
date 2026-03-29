"use client";

import React, { useState } from "react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { ref, push, set } from "firebase/database";
import { rtdb } from "@/lib/firebase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNavbar from "@/components/MobileNavbar";
import { ShoppingBag, Truck, CreditCard, ShieldCheck, CheckCircle2, ArrowLeft, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Order } from "@/types";

export default function CheckoutPage() {
  const { cart, totalPrice, totalItems, clearCart } = useCart();
  const { user } = useAuth();
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [orderId, setOrderId] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    setLoading(true);

    try {
      const orderData: Order = {
        customerName: formData.name,
        phone: formData.phone,
        address: formData.address,
        items: cart.map(item => ({
          productId: item.id,
          productName: item.name,
          price: item.price,
          quantity: item.quantity,
          variant: item.variant
        })),
        productDetails: {
          productId: cart[0].id,
          productName: cart[0].name,
          price: cart[0].price,
          variant: cart[0].variant
        },
        totalPrice: totalPrice,
        status: "pending",
        timestamp: Date.now(),
        userEmail: user?.email || "",
        userId: user?.uid || "",
      };

      // 1. Save to Global Orders Node
      const ordersRef = ref(rtdb, "orders");
      const newOrderRef = push(ordersRef);
      await set(newOrderRef, orderData);
      
      const key = newOrderRef.key;
      setOrderId(key || "");

      // 2. Save to User's Private Orders Node
      if (user?.uid) {
        const userOrderRef = ref(rtdb, `users/${user.uid}/orders/${key}`);
        await set(userOrderRef, orderData);
      }

      clearCart();
      setSuccess(true);
      window.scrollTo(0, 0);
    } catch (error) {
      console.error("Error creating order:", error);
      alert("অর্ডার করার সময় সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <main className="min-h-screen bg-white">
        <Header />
        <div className="max-w-3xl mx-auto px-4 py-20 text-center">
          <div className="flex flex-col items-center gap-6">
            <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center text-green-500 mb-4">
              <CheckCircle2 size={64} />
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-[#212121] uppercase tracking-tighter">অর্ডার সফল হয়েছে!</h1>
            <p className="text-gray-600 text-lg max-w-md">ধন্যবাদ আপনার অর্ডারের জন্য। আপনার অর্ডার আইডি: <span className="font-bold text-[#F85606]">#{orderId.slice(-8).toUpperCase()}</span></p>
            <p className="text-gray-500">অর্ডারটি নিশ্চিত করতে আমরা শীঘ্রই আপনার সাথে ফোনে যোগাযোগ করবো।</p>
            
            <div className="flex flex-col sm:flex-row gap-4 mt-8 w-full max-w-md">
              <Link 
                href="/dashboard"
                className="flex-1 bg-[#212121] text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-black transition-all"
              >
                আমার অর্ডার দেখুন
              </Link>
              <Link 
                href="/"
                className="flex-1 bg-[#F85606] text-white py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-[#E04D05] transition-all shadow-lg shadow-orange-100"
              >
                আরও শপিং করুন
              </Link>
            </div>
          </div>
        </div>
        <Footer />
        <MobileNavbar />
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <div className="flex flex-col items-center gap-6">
            <ShoppingBag size={64} className="text-gray-200" />
            <h2 className="text-2xl font-black uppercase tracking-tighter">আপনার কার্ট খালি</h2>
            <Link href="/" className="bg-[#F85606] text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs">শপিং শুরু করুন</Link>
          </div>
        </div>
        <Footer />
        <MobileNavbar />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F8F8] pb-20 lg:pb-0">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="flex items-center gap-3 mb-8">
          <Link href="/cart" className="p-2 hover:bg-gray-100 rounded-full text-gray-400 hover:text-[#212121] transition-all">
            <ArrowLeft size={24} />
          </Link>
          <h1 className="text-2xl md:text-4xl font-black uppercase tracking-tighter text-[#212121]">Checkout</h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Shipping Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 bg-orange-50 rounded-xl flex items-center justify-center text-[#F85606]">
                  <Truck size={20} />
                </div>
                <h2 className="text-lg font-black uppercase tracking-widest">Shipping Information</h2>
              </div>
              
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest ml-1">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="আপনার নাম লিখুন"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-[#F85606] transition-all text-sm font-bold"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest ml-1">Phone Number</label>
                  <input 
                    required
                    type="tel" 
                    placeholder="01XXXXXXXXX"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-[#F85606] transition-all text-sm font-bold"
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest ml-1">Delivery Address</label>
                  <textarea 
                    required
                    rows={4}
                    placeholder="আপনার বিস্তারিত ঠিকানা (বাসা নং, রোড নং, এলাকা, জেলা) লিখুন"
                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:border-[#F85606] transition-all text-sm font-bold resize-none"
                    value={formData.address}
                    onChange={(e) => setFormData({...formData, address: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-500">
                  <CreditCard size={20} />
                </div>
                <h2 className="text-lg font-black uppercase tracking-widest">Payment Method</h2>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-100 rounded-2xl flex items-center gap-4">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-blue-500 shadow-sm">
                  <CheckCircle2 size={20} />
                </div>
                <div>
                  <p className="text-sm font-black text-blue-900 uppercase tracking-tight">Cash on Delivery</p>
                  <p className="text-[10px] text-blue-700 font-bold uppercase">পণ্য হাতে পেয়ে টাকা পরিশোধ করুন</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <div className="bg-white p-6 md:p-8 rounded-3xl border border-gray-100 shadow-sm">
              <h2 className="text-lg font-black uppercase tracking-widest mb-8">Order Summary</h2>
              
              <div className="space-y-6 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map((item) => (
                  <div key={`${item.id}-${item.variant}`} className="flex gap-4">
                    <div className="relative w-16 h-16 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0">
                      <Image src={item.image} alt={item.name} fill className="object-cover" />
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-[11px] font-black text-[#212121] uppercase tracking-tight line-clamp-1">{item.name}</h3>
                      {item.variant && (
                        <p className="text-[9px] font-black text-[#F85606] uppercase tracking-widest mt-1">Size: {item.variant}</p>
                      )}
                      <div className="flex items-center justify-between mt-1">
                        <span className="text-[10px] text-[#757575] font-bold">Qty: {item.quantity}</span>
                        <span className="text-xs font-black text-[#212121]">৳{item.price * item.quantity}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-gray-100 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#757575] font-bold uppercase tracking-widest text-[10px]">Subtotal ({totalItems} items)</span>
                  <span className="font-black text-[#212121]">৳{totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#757575] font-bold uppercase tracking-widest text-[10px]">Shipping Fee</span>
                  <span className="font-black text-green-600 uppercase tracking-widest text-[10px]">Free</span>
                </div>
                <div className="pt-4 flex justify-between items-center">
                  <span className="text-base font-black uppercase tracking-tighter text-[#212121]">Total Amount</span>
                  <span className="text-3xl font-black text-[#F85606] tracking-tighter">৳{totalPrice}</span>
                </div>
              </div>

              <button 
                disabled={loading}
                type="submit"
                className="w-full mt-8 bg-[#F85606] text-white py-5 rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-[#E04D05] transition-all shadow-xl shadow-orange-100 active:scale-[0.98] flex items-center justify-center gap-3 disabled:opacity-50"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Processing...
                  </>
                ) : (
                  <>
                    Confirm Order
                    <CheckCircle2 size={18} />
                  </>
                )}
              </button>
              
              <div className="mt-6 flex items-center justify-center gap-2 text-green-600">
                <ShieldCheck size={16} />
                <span className="text-[9px] font-black uppercase tracking-widest">Secure Checkout</span>
              </div>
            </div>
          </div>
        </form>
      </div>

      <Footer />
      <MobileNavbar />
    </main>
  );
}
