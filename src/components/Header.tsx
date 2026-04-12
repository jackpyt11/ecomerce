"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingCart, User } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import CartDrawer from "./CartDrawer";

type HeaderVariant = "solid" | "transparent";

const Header = ({ variant = "solid" }: { variant?: HeaderVariant }) => {
  const { totalItems, isCartDrawerOpen, setIsCartDrawerOpen } = useCart();
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isTransparent = variant === "transparent";

  const navLinks = [
    { name: "ছেলেদের পোশাক", href: "/category/mens-collection" },
    { name: "মেয়েদের পোশাক", href: "/category/womens-collection" },
    { name: "কাপল এন্ড কম্বো", href: "/category/combo-offers" },
    { name: "ইলেকট্রনিক্স এবং গ্যাজেট", href: "/category/electronics-gadgets" },
    { name: "গৃহ সামগ্রী", href: "/category/home-essentials" },
    { name: "ব্যাগ কালেকশন", href: "/category/bags-collection" },
    { name: "জুয়েলারি এন্ড এক্সেসরিজ", href: "/category/jewelry-accessories" },
  ];

  return (
    <header
      className={
        isTransparent
          ? "sticky top-0 z-50 bg-[#0A0F1C]/65 backdrop-blur-md border-b border-white/10 text-white"
          : "sticky top-0 z-50 border-b border-white/10 bg-[#0A0F1C] text-white"
      }
    >
      <div className="max-w-7xl mx-auto px-4">
        <div className="h-16 md:h-20 flex items-center justify-between gap-4">
          <Link href="/" className="leading-none">
            <p className="text-lg md:text-xl font-black tracking-tight">NokshaBari</p>
            <p className="text-[10px] md:text-[11px] font-bold text-white/70 tracking-widest uppercase">ঐতিহ্য ও শিল্পের ঘর</p>
          </Link>

          <nav className="hidden lg:flex items-center gap-6">
            {navLinks.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-[12px] font-bold text-white/80 hover:text-white transition-colors whitespace-nowrap"
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 md:gap-3">
            <Link
              href={user ? "/dashboard" : "/login"}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-[11px] font-black uppercase tracking-widest border border-white/10"
            >
              <User size={16} />
              {user ? "Account" : "Login"}
            </Link>

            <button
              onClick={() => setIsCartDrawerOpen(true)}
              className="relative p-2 rounded-xl hover:bg-white/5 transition-colors"
              aria-label="Open Cart"
            >
              <ShoppingCart size={20} />
              <span className="absolute -top-1 -right-1 bg-[#1B63D1] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border border-[#0A0F1C]">
                {totalItems}
              </span>
            </button>

            <button
              onClick={() => setIsMenuOpen(true)}
              className="lg:hidden p-2 rounded-xl hover:bg-white/5 transition-colors"
              aria-label="Open Menu"
            >
              <Menu size={22} />
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 z-[60] lg:hidden"
            />
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              className="fixed top-0 left-0 bottom-0 w-[280px] bg-white z-[70] lg:hidden flex flex-col"
            >
              <div className="p-5 border-b border-gray-100 flex items-center justify-between">
                <p className="text-sm font-black uppercase tracking-widest text-[#0A0F1C]">Menu</p>
                <button onClick={() => setIsMenuOpen(false)} className="text-gray-400" aria-label="Close Menu">
                  <X size={24} />
                </button>
              </div>
              <div className="flex-grow overflow-y-auto">
                {navLinks.map((cat) => (
                  <Link
                    key={cat.name}
                    href={cat.href}
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-6 py-4 text-sm font-bold text-gray-800 border-b border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
              <div className="p-6 border-t border-gray-100 bg-white">
                <Link
                  href={user ? "/dashboard" : "/login"}
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-[#1B63D1] text-white py-3.5 rounded-xl font-black text-xs uppercase tracking-widest"
                >
                  <User size={18} />
                  {user ? "Account" : "Login"}
                </Link>
                <button
                  onClick={() => {
                    setIsCartDrawerOpen(true);
                    setIsMenuOpen(false);
                  }}
                  className="mt-3 w-full py-3.5 rounded-xl border border-gray-200 text-[#0A0F1C] font-black text-xs uppercase tracking-widest hover:bg-gray-50 transition-colors"
                >
                  Cart
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <CartDrawer isOpen={isCartDrawerOpen} onClose={() => setIsCartDrawerOpen(false)} />
    </header>
  );
};

export default Header;
