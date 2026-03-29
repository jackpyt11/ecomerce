"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Zap } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNavbar from "@/components/MobileNavbar";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <main className="min-h-screen bg-white pb-20 lg:pb-0">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-3 mb-8 border-b-2 border-accent-orange pb-3">
          <ShoppingBag className="text-accent-orange" size={24} />
          <h1 className="text-xl md:text-2xl font-black uppercase tracking-tight">
            আপনার কার্ট ({totalItems})
          </h1>
        </div>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items List */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item) => (
                <div 
                  key={`${item.id}-${item.variant || 'default'}`}
                  className="flex items-center gap-4 p-4 border border-border-grey rounded-lg bg-white hover:border-accent-orange transition-colors"
                >
                  <div className="relative w-20 h-20 flex-shrink-0 bg-gray-100 rounded-md overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  
                  <div className="flex-grow min-w-0">
                    <h3 className="text-sm md:text-base font-bold text-gray-900 truncate uppercase tracking-tight">
                      {item.name}
                    </h3>
                    {item.variant && (
                      <p className="text-xs text-gray-500">সাইজ: {item.variant}</p>
                    )}
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-accent-orange font-black text-sm md:text-base">
                        ৳{item.price}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-3">
                    <button 
                      onClick={() => removeFromCart(item.id, item.variant)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                    
                    <div className="flex items-center border border-gray-200 rounded-md overflow-hidden bg-gray-50">
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity - 1, item.variant)}
                        className="p-1.5 hover:bg-gray-200 transition-colors"
                      >
                        <Minus size={14} />
                      </button>
                      <span className="px-3 py-1 text-sm font-bold min-w-[2rem] text-center">
                        {item.quantity}
                      </span>
                      <button 
                        onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant)}
                        className="p-1.5 hover:bg-gray-200 transition-colors"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              
              <Link 
                href="/"
                className="inline-flex items-center gap-2 text-sm font-bold text-gray-500 hover:text-accent-orange transition-colors mt-4"
              >
                <ArrowLeft size={16} />
                আরও শপিং করুন
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="border border-border-grey rounded-lg p-6 bg-gray-50 sticky top-28">
                <h2 className="text-lg font-black uppercase tracking-widest border-b border-gray-200 pb-4 mb-4">
                  অর্ডার সামারি
                </h2>
                
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">সাব-টোটাল ({totalItems} টি পণ্য)</span>
                    <span className="font-bold">৳{totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">ডেলিভারি চার্জ</span>
                    <span className="font-bold text-green-600">ফ্রি</span>
                  </div>
                  <div className="pt-4 border-t border-gray-200 flex justify-between">
                    <span className="text-base font-black">মোট</span>
                    <span className="text-xl font-black text-accent-orange">৳{totalPrice}</span>
                  </div>
                </div>

                <Link 
                  href="/checkout"
                  className="w-full flex items-center justify-center gap-2 bg-accent-orange text-white py-4 rounded-md font-black uppercase tracking-[0.2em] text-sm hover:bg-accent-orange-hover transition-all shadow-lg active:scale-95"
                >
                  <Zap size={18} fill="currentColor" />
                  অর্ডার করুন
                </Link>
                
                <p className="text-[10px] text-gray-400 mt-4 text-center italic">
                  * ডেলিভারি এর সময় টাকা পরিশোধ করুন
                </p>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-24 bg-gray-50 rounded-lg flex flex-col items-center gap-6 border-2 border-dashed border-gray-200">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center text-gray-300">
              <ShoppingBag size={40} />
            </div>
            <div className="space-y-2">
              <p className="text-gray-900 font-bold text-xl uppercase tracking-widest">আপনার কার্ট খালি!</p>
              <p className="text-gray-500 text-sm">আমাদের কালেকশন থেকে আপনার পছন্দের পণ্যটি খুঁজুন।</p>
            </div>
            <Link 
              href="/"
              className="bg-foreground text-white px-8 py-3 rounded-md font-bold uppercase tracking-widest text-sm hover:bg-gray-800 transition-all shadow-md active:scale-95"
            >
              শপিং শুরু করুন
            </Link>
          </div>
        )}
      </div>

      <Footer />
      <MobileNavbar />
    </main>
  );
}
