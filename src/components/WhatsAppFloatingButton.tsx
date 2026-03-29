"use client";

import React, { useState, useEffect } from "react";
import { MessageCircle, X } from "lucide-react";

const WhatsAppFloatingButton = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-24 right-6 z-[100] lg:bottom-10 lg:right-10 animate-in slide-in-from-bottom-10 duration-500">
      <div className="relative group">
        {/* Tooltip */}
        <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 hidden group-hover:flex items-center">
          <div className="bg-white text-[#212121] px-4 py-2 rounded-xl shadow-xl border border-gray-100 whitespace-nowrap">
            <p className="text-[11px] font-black uppercase tracking-widest">যেকোনো প্রয়োজনে চ্যাট করুন</p>
          </div>
          <div className="w-2 h-2 bg-white rotate-45 border-r border-t border-gray-100 -ml-1"></div>
        </div>

        {/* Close Button */}
        <button 
          onClick={() => setIsVisible(false)}
          className="absolute -top-2 -right-2 bg-white text-gray-400 p-1 rounded-full shadow-md border border-gray-50 hover:text-red-500 transition-colors z-10"
        >
          <X size={12} />
        </button>

        {/* Main Button */}
        <a
          href="https://wa.me/8801310358004"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-[#25D366] text-white rounded-full shadow-2xl shadow-green-200 hover:scale-110 active:scale-95 transition-all duration-300"
        >
          <MessageCircle size={30} fill="currentColor" />
          <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>
        </a>
      </div>
    </div>
  );
};

export default WhatsAppFloatingButton;
