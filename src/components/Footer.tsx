"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Truck, ShieldCheck, RotateCcw, Headphones, MapPin, Phone, Mail, MessageCircle } from "lucide-react";
import Image from "next/image";
import { ref, onValue } from "firebase/database";
import { rtdb } from "@/lib/firebase";

const Footer = () => {
  const [settings, setSettings] = useState({
    address: "রানীরন্দর, চিরিরবন্দর, দিনাজপুর।",
    phone: "+8801310358004",
    email: "support@jononimart.store",
    whatsapp: "+8801310358004",
    facebook: "#",
    twitter: "#",
    linkedin: "#",
    youtube: "#"
  });

  useEffect(() => {
    const settingsRef = ref(rtdb, 'settings');
    const unsubscribe = onValue(settingsRef, (snapshot) => {
      if (snapshot.exists()) {
        setSettings(snapshot.val());
      }
    });
    return () => unsubscribe();
  }, []);

  return (
    <footer className="w-full mt-12">
      {/* 1. Trust Badges Section */}
      <div className="bg-white border-y border-gray-100 py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="flex items-center gap-4 group">
            <div className="p-3 bg-orange-50 rounded-2xl group-hover:bg-[#F85606] group-hover:text-white transition-all duration-300">
              <Truck size={32} className="text-[#F85606] group-hover:text-white" />
            </div>
            <div>
              <h4 className="text-sm font-black text-gray-900 uppercase leading-tight">Fast Delivery</h4>
              <p className="text-[11px] text-gray-500 font-medium">সারা দেশে দ্রুত ডেলিভারি</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group">
            <div className="p-3 bg-orange-50 rounded-2xl group-hover:bg-[#F85606] group-hover:text-white transition-all duration-300">
              <ShieldCheck size={32} className="text-[#F85606] group-hover:text-white" />
            </div>
            <div>
              <h4 className="text-sm font-black text-gray-900 uppercase leading-tight">Cash On Delivery</h4>
              <p className="text-[11px] text-gray-500 font-medium">পণ্য হাতে পেয়ে টাকা পরিশোধ</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group">
            <div className="p-3 bg-orange-50 rounded-2xl group-hover:bg-[#F85606] group-hover:text-white transition-all duration-300">
              <RotateCcw size={32} className="text-[#F85606] group-hover:text-white" />
            </div>
            <div>
              <h4 className="text-sm font-black text-gray-900 uppercase leading-tight">Easy Return</h4>
              <p className="text-[11px] text-gray-500 font-medium">সহজ রিটার্ন পলিসি</p>
            </div>
          </div>
          <div className="flex items-center gap-4 group">
            <div className="p-3 bg-orange-50 rounded-2xl group-hover:bg-[#F85606] group-hover:text-white transition-all duration-300">
              <Headphones size={32} className="text-[#F85606] group-hover:text-white" />
            </div>
            <div>
              <h4 className="text-sm font-black text-gray-900 uppercase leading-tight">24/7 Support</h4>
              <p className="text-[11px] text-gray-500 font-medium">যেকোনো প্রয়োজনে কল করুন</p>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Main Footer Section (Daraz Orange) */}
      <div className="bg-[#F85606] text-white py-16 pb-24 md:pb-16">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand & Address */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className="w-10 h-10 bg-white/10 rounded-xl rotate-12 absolute inset-0 group-hover:rotate-45 transition-all blur-[1px]"></div>
                <div className="w-10 h-10 bg-gradient-to-br from-white to-gray-200 rounded-xl flex items-center justify-center text-[#F85606] shadow-xl relative z-10 border border-white/40 overflow-hidden">
                  <span className="text-xl font-black italic tracking-tighter">J</span>
                </div>
              </div>
              <div className="flex flex-col items-start leading-none ml-1">
                <span className="text-white text-2xl font-black tracking-tighter uppercase">JONONI</span>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-white text-[10px] font-black tracking-[0.5em] uppercase opacity-80">MART</span>
                  <div className="w-1 h-1 bg-white rounded-full animate-bounce"></div>
                </div>
              </div>
            </Link>
            <ul className="space-y-4 text-xs font-medium text-white/80">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-white shrink-0" />
                <span>Address: {settings.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-white shrink-0" />
                <span>Hotline: {settings.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-white shrink-0" />
                <span>E-mail: {settings.email}</span>
              </li>
            </ul>
          </div>

          {/* Pages */}
          <div className="space-y-6">
            <h3 className="text-lg font-black uppercase tracking-tighter border-l-4 border-white pl-3">Pages</h3>
            <ul className="space-y-3 text-xs font-medium text-white/80">
              <li><Link href="/about" className="hover:text-white transition-colors underline-offset-4 hover:underline">About us</Link></li>
              <li><Link href="/privacy" className="hover:text-white transition-colors underline-offset-4 hover:underline">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors underline-offset-4 hover:underline">Terms and Condition</Link></li>
            </ul>
          </div>

          {/* Partners */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-black uppercase tracking-tighter border-l-4 border-white pl-3">Payment Partner</h3>
              <div className="flex flex-wrap gap-2">
                <div className="bg-white px-2 py-1 rounded h-8 flex items-center justify-center">
                  <span className="text-[8px] font-black text-blue-900">VISA</span>
                </div>
                <div className="bg-white px-2 py-1 rounded h-8 flex items-center justify-center">
                  <span className="text-[8px] font-black text-red-600">Mastercard</span>
                </div>
                <div className="bg-white px-2 py-1 rounded h-8 flex items-center justify-center">
                  <span className="text-[8px] font-black text-pink-500">bKash</span>
                </div>
                <div className="bg-white px-2 py-1 rounded h-8 flex items-center justify-center">
                  <span className="text-[8px] font-black text-orange-500">Nagad</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-black uppercase tracking-tighter border-l-4 border-white pl-3">Delivery Partner</h3>
              <div className="flex flex-wrap gap-2">
                <div className="bg-white px-3 py-1 rounded h-8 flex items-center justify-center">
                  <span className="text-[8px] font-black text-red-600">REDX</span>
                </div>
                <div className="bg-white px-3 py-1 rounded h-8 flex items-center justify-center">
                  <span className="text-[8px] font-black text-blue-600">Pathao</span>
                </div>
                <div className="bg-white px-3 py-1 rounded h-8 flex items-center justify-center text-green-700">
                  <span className="text-[8px] font-black">Steadfast</span>
                </div>
              </div>
            </div>
          </div>

          {/* Live Chat & Social */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-lg font-black uppercase tracking-tighter border-l-4 border-white pl-3">Live Chat</h3>
              <Link 
                href={`https://wa.me/${settings.whatsapp.replace(/\+/g, '')}`} 
                target="_blank"
                className="inline-flex items-center gap-2 bg-white text-black px-4 py-2 rounded shadow-lg hover:bg-gray-100 transition-all group"
              >
                <div className="bg-green-500 p-1 rounded-full text-white">
                  <MessageCircle size={20} />
                </div>
                <div className="flex flex-col items-start leading-none">
                  <span className="text-[10px] font-bold text-gray-500">Whatsapp</span>
                  <span className="text-[8px] font-black">click to chat</span>
                </div>
              </Link>
            </div>
            <div className="space-y-4">
              <h3 className="text-lg font-black uppercase tracking-tighter border-l-4 border-white pl-3">Follow Us</h3>
              <div className="flex gap-4">
                <Link href={settings.facebook} className="text-white hover:scale-110 transition-transform">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>
                </Link>
                <Link href={settings.twitter} className="text-white hover:scale-110 transition-transform">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path></svg>
                </Link>
                <Link href={settings.linkedin} className="text-white hover:scale-110 transition-transform">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
                </Link>
                <Link href={settings.youtube} className="text-white hover:scale-110 transition-transform">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.14 1 12 1 12s0 3.86.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.86 23 12 23 12s0-3.86-.46-5.58z"></path><polygon points="9.75 15.02 15.2 12 9.75 8.98 9.75 15.02"></polygon></svg>
                </Link>
                <Link href={`https://wa.me/${settings.whatsapp.replace(/\+/g, '')}`} className="text-white hover:scale-110 transition-transform"><MessageCircle size={20} /></Link>
              </div>
            </div>
          </div>
        </div>

        {/* 3. Bottom Copyright Section */}
        <div className="max-w-7xl mx-auto px-4 mt-16 pt-8 border-t border-white/20 text-center">
          <p className="text-[10px] md:text-xs text-white/70 font-medium">
            © 2018-2026 All Rights Reserved. Design & Develop by <span className="text-white font-bold underline underline-offset-4">Jononi Computer & IT Solution</span>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
