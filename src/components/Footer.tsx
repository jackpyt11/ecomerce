"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, MessageCircle } from "lucide-react";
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
    <footer className="w-full bg-[#0A0F1C] text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 py-14 pb-24 md:pb-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand & Address */}
          <div className="space-y-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center font-black text-[#1B63D1]">
                N
              </div>
              <div className="leading-none">
                <p className="text-2xl font-black tracking-tight">NokshaBari</p>
                <p className="text-[10px] font-bold text-white/70 tracking-widest uppercase">ঐতিহ্য ও শিল্পের ঘর</p>
              </div>
            </Link>
            <ul className="space-y-4 text-xs font-medium text-white/75">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-white/80 shrink-0" />
                <span>Address: {settings.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-white/80 shrink-0" />
                <span>Hotline: {settings.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-white/80 shrink-0" />
                <span>E-mail: {settings.email}</span>
              </li>
            </ul>
          </div>

          {/* Pages */}
          <div className="space-y-6">
            <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/90">Pages</h3>
            <ul className="space-y-3 text-xs font-medium text-white/75">
              <li><Link href="/category" className="hover:text-white transition-colors">Shop</Link></li>
              <li><Link href="/dashboard" className="hover:text-white transition-colors">My Account</Link></li>
              <li><Link href="/cart" className="hover:text-white transition-colors">Cart</Link></li>
            </ul>
          </div>

          {/* Partners */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/90">Payment</h3>
              <div className="flex flex-wrap gap-2">
                <div className="bg-white/5 border border-white/10 px-3 py-2 rounded-xl h-9 flex items-center justify-center">
                  <span className="text-[9px] font-black text-white/90">VISA</span>
                </div>
                <div className="bg-white/5 border border-white/10 px-3 py-2 rounded-xl h-9 flex items-center justify-center">
                  <span className="text-[9px] font-black text-white/90">Mastercard</span>
                </div>
                <div className="bg-white/5 border border-white/10 px-3 py-2 rounded-xl h-9 flex items-center justify-center">
                  <span className="text-[9px] font-black text-white/90">bKash</span>
                </div>
                <div className="bg-white/5 border border-white/10 px-3 py-2 rounded-xl h-9 flex items-center justify-center">
                  <span className="text-[9px] font-black text-white/90">Nagad</span>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/90">Delivery</h3>
              <div className="flex flex-wrap gap-2">
                <div className="bg-white/5 border border-white/10 px-3 py-2 rounded-xl h-9 flex items-center justify-center">
                  <span className="text-[9px] font-black text-white/90">REDX</span>
                </div>
                <div className="bg-white/5 border border-white/10 px-3 py-2 rounded-xl h-9 flex items-center justify-center">
                  <span className="text-[9px] font-black text-white/90">Pathao</span>
                </div>
                <div className="bg-white/5 border border-white/10 px-3 py-2 rounded-xl h-9 flex items-center justify-center">
                  <span className="text-[9px] font-black text-white/90">Steadfast</span>
                </div>
              </div>
            </div>
          </div>

          {/* Live Chat & Social */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/90">Support</h3>
              <Link 
                href={`https://wa.me/${settings.whatsapp.replace(/\+/g, '')}`} 
                target="_blank"
                className="inline-flex items-center gap-2 bg-[#1B63D1] text-white px-4 py-3 rounded-xl hover:bg-[#215fbe] transition-colors font-black text-[11px] uppercase tracking-widest"
              >
                <MessageCircle size={18} />
                WhatsApp
              </Link>
            </div>
            <div className="space-y-4">
              <h3 className="text-sm font-black uppercase tracking-[0.2em] text-white/90">Follow</h3>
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

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center">
          <p className="text-[10px] md:text-xs text-white/60 font-medium">
            © 2026 NokshaBari. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
