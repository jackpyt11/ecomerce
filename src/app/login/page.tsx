"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, rtdb } from "@/lib/firebase";
import { ref, get, child } from "firebase/database";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LoginPage() {
  const [identifier, setIdentifier] = useState(""); // Can be email or mobile
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    let loginEmail = identifier;

    // Check if identifier is a mobile number (e.g., starts with 01 and has 11 digits)
    const isMobile = /^01[3-9]\d{8}$/.test(identifier);

    try {
      if (isMobile) {
        // Look up email associated with this mobile number
        const dbRef = ref(rtdb);
        const snapshot = await get(child(dbRef, `mobile_mappings/${identifier}`));
        if (snapshot.exists()) {
          loginEmail = snapshot.val().email;
        } else {
          throw new Error("Mobile number not registered.");
        }
      }

      await signInWithEmailAndPassword(auth, loginEmail, password);
      router.push("/dashboard");
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : "";
      if (message === "Mobile number not registered.") {
        setError("এই মোবাইল নম্বরটি দিয়ে কোনো অ্যাকাউন্ট খোলা হয়নি।");
      } else {
        setError("ইমেইল/মোবাইল অথবা পাসওয়ার্ড সঠিক নয়। আবার চেষ্টা করুন।");
      }
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-start">
          
          {/* Login Form */}
          <div className="space-y-8">
            <h1 className="text-4xl font-bold text-[#212121] uppercase tracking-tight">LOGIN</h1>
            
            <form onSubmit={handleLogin} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Phone Number or Email*</label>
                <input
                  type="text"
                  required
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Your phone number or email"
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-sm focus:outline-none focus:border-black transition-all text-sm placeholder:text-gray-400"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">Password*</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Your password"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-100 rounded-sm focus:outline-none focus:border-black transition-all text-sm placeholder:text-gray-400"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
              </div>

              {error && (
                <p className="text-red-500 text-xs font-medium">{error}</p>
              )}

              <div className="text-right">
                <Link href="/forgot-password" className="text-sm font-medium text-gray-900 hover:underline">
                  Forgot Password?
                </Link>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="bg-[#1A0A0A] text-white px-12 py-3 text-sm font-bold uppercase tracking-widest hover:bg-black transition-all disabled:opacity-70 flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : "LOGIN"}
              </button>
            </form>
          </div>

          {/* New Customer Section */}
          <div className="md:border-l md:border-gray-100 md:pl-24 space-y-8 h-full">
            <h2 className="text-4xl font-bold text-[#212121] uppercase tracking-tight">NEW CUSTOMER?</h2>
            <p className="text-gray-600 leading-relaxed max-w-md">
              Join our family! Sign up today to receive exclusive offers, updates on new products, and much more.
            </p>
            <Link 
              href="/register"
              className="inline-block bg-[#1A0A0A] text-white px-12 py-3 text-sm font-bold uppercase tracking-widest hover:bg-black transition-all"
            >
              REGISTER
            </Link>
          </div>

        </div>
      </div>

      <Footer />
    </main>
  );
}
