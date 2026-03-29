"use client";

import React, { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNavbar from "@/components/MobileNavbar";
import CustomerDashboard from "@/components/CustomerDashboard";
import { X } from "lucide-react";

export default function DashboardPage() {
  const { user, loading, isBlocked, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading || !user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F85606]"></div>
      </div>
    );
  }

  if (isBlocked) {
    return (
      <main className="min-h-screen bg-white pb-20 lg:pb-0 flex items-center justify-center p-4">
        <div className="max-w-md w-full text-center space-y-6 bg-red-50 p-10 rounded-[2.5rem] border border-red-100">
          <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center mx-auto text-red-500 shadow-sm">
            <X size={40} />
          </div>
          <h1 className="text-2xl font-black text-[#212121] uppercase tracking-tighter">অ্যাকাউন্ট ব্লক করা হয়েছে</h1>
          <p className="text-[#757575] text-sm leading-relaxed">দুঃখিত, আপনার অ্যাকাউন্টটি সাময়িকভাবে স্থগিত করা হয়েছে। বিস্তারিত জানতে আমাদের সাপোর্টে যোগাযোগ করুন।</p>
          <button 
            onClick={logout}
            className="w-full py-4 bg-red-500 text-white rounded-2xl font-black uppercase tracking-widest text-xs hover:bg-red-600 transition-all shadow-lg active:scale-95"
          >
            লগআউট করুন
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white pb-20 lg:pb-0">
      <Header />
      
      <CustomerDashboard user={user} logout={logout} />

      <Footer />
      <MobileNavbar />
    </main>
  );
}
