"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, ShoppingCart, User, Menu, X, Heart, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import CartDrawer from "./CartDrawer";

const Header = () => {
  const { totalItems, isCartDrawerOpen, setIsCartDrawerOpen } = useCart();
  const { user } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Combo Offers", href: "/category/combo-offers" },
    { name: "Winter Collection", href: "/category/winter-collection" },
    { 
      name: "Men's Collection", 
      href: "/category/mens-collection",
      subCategories: [
        { name: "Innerwear & Essentials", href: "/category/mens-innerwear" },
        { name: "Shirts", href: "/category/mens-shirts" },
        { name: "Panjabi", href: "/category/mens-panjabi" }
      ]
    },
    { 
      name: "Women's Collection", 
      href: "/category/womens-collection",
      subCategories: [
        { name: "Innerwear & Essentials", href: "/category/womens-innerwear" },
        { name: "Threepiece", href: "/category/womens-threepiece" },
        { name: "Saree", href: "/category/womens-saree" }
      ]
    },
    { name: "Beauty & Cosmetics", href: "/category/beauty-cosmetics" },
    { name: "Special Offers", href: "/category/special-offers" },
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
      setIsSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-50 shadow-md">
      {/* Main Header Row - Daraz Orange */}
      <div className="bg-[#F85606] text-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16 md:h-20 gap-4">
            
            {/* 1. Logo (Ultra Premium Design) */}
            <Link href="/" className="flex-shrink-0 flex items-center gap-3 group">
              <div className="relative">
                {/* 3D Prism Effect Layers */}
                <div className="w-12 h-12 md:w-14 md:h-14 bg-white/10 rounded-2xl rotate-12 absolute inset-0 group-hover:rotate-45 transition-all duration-700 blur-[2px]"></div>
                <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-white to-gray-200 rounded-2xl shadow-2xl relative z-10 flex items-center justify-center border border-white/50 overflow-hidden">
                  {/* Glossy Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/30 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                  
                  <span className="text-3xl md:text-4xl font-black text-[#F85606] italic tracking-tighter drop-shadow-sm select-none">J</span>
                  
                  {/* Decorative Prism Corner */}
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#F85606]/5 rounded-full blur-xl"></div>
                </div>
              </div>
              
              <div className="flex flex-col items-start leading-none ml-1">
                <div className="relative">
                  <span className="text-white text-2xl md:text-4xl font-black tracking-tighter uppercase inline-block drop-shadow-lg">
                    JONONI
                  </span>
                  {/* Premium Underline */}
                  <div className="absolute -bottom-1 left-0 w-full h-1 bg-gradient-to-r from-white via-white/50 to-transparent rounded-full transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-white text-[10px] md:text-[12px] font-black tracking-[0.5em] uppercase opacity-80">MART</span>
                  <div className="w-1.5 h-1.5 bg-white rounded-full animate-bounce shadow-[0_0_8px_rgba(255,255,255,0.8)]"></div>
                </div>
              </div>
            </Link>

            {/* 2. Search Bar (Centered on Desktop) */}
            <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-2xl">
              <div className="relative w-full flex items-center bg-white rounded-md overflow-hidden shadow-sm">
                <input
                  type="text"
                  placeholder="Search in Jononi Mart"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent py-2.5 px-4 text-sm focus:outline-none text-gray-800 placeholder-gray-400"
                />
                <button type="submit" className="bg-[#FFE1D2] p-2.5 text-[#F85606] hover:bg-white transition-colors">
                  <Search size={20} />
                </button>
              </div>
            </form>

            {/* 3. Right Actions (Profile, Wishlist, Cart) */}
            <div className="flex items-center justify-end gap-3 md:gap-6">
              {/* Mobile Search Toggle */}
              <button 
                onClick={() => setIsSearchOpen(!isSearchOpen)}
                className="lg:hidden p-2 text-white"
              >
                <Search size={24} />
              </button>

              {/* Login / My Profile */}
              <Link 
                href={user ? "/dashboard" : "/login"} 
                className="flex flex-col items-center gap-0.5 text-white hover:text-white/80 transition-colors group"
              >
                <User size={24} />
                <span className="hidden md:inline uppercase tracking-widest text-[9px] font-black">
                  {user ? "Profile" : "Login"}
                </span>
              </Link>

              {/* Wishlist */}
              <Link 
                href="/dashboard?tab=wishlist" 
                className="flex flex-col items-center gap-0.5 text-white hover:text-white/80 transition-colors group"
              >
                <Heart size={24} />
                <span className="hidden md:inline uppercase tracking-widest text-[9px] font-black">Wishlist</span>
              </Link>

              {/* Cart Button */}
              <button 
                onClick={() => setIsCartDrawerOpen(true)}
                className="flex flex-col items-center gap-0.5 text-white hover:text-white/80 transition-colors group relative"
              >
                <div className="relative">
                  <ShoppingCart size={24} />
                  <span className="absolute -top-2 -right-2 bg-white text-[#F85606] text-[10px] font-black w-4 h-4 rounded-full flex items-center justify-center border border-[#F85606] shadow-sm">
                    {totalItems}
                  </span>
                </div>
                <span className="hidden md:inline uppercase tracking-widest text-[9px] font-black">Cart</span>
              </button>

              {/* Mobile Menu Icon */}
              <button 
                onClick={() => setIsMenuOpen(true)}
                className="lg:hidden p-2 text-white"
              >
                <Menu size={24} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Category Bar (Light Grey/White) */}
      <nav className="hidden lg:block bg-white py-3 border-b border-gray-100 shadow-sm relative z-40">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center gap-4">
          {navLinks.map((cat) => (
            <div key={cat.name} className="group relative">
              <Link 
                href={cat.href} 
                className="text-[12px] xl:text-[13px] font-bold text-[#757575] hover:text-[#F85606] transition-all tracking-wider uppercase whitespace-nowrap flex items-center gap-1"
              >
                {cat.name}
                {cat.subCategories && (
                  <ChevronDown size={14} className="group-hover:rotate-180 transition-transform duration-300" />
                )}
              </Link>
              
              {/* Desktop Dropdown */}
              {cat.subCategories && (
                <div className="absolute top-full left-0 pt-3 hidden group-hover:block w-56 animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="bg-white border border-gray-100 shadow-2xl rounded-xl overflow-hidden py-2">
                    {cat.subCategories.map((sub) => (
                      <Link 
                        key={sub.name}
                        href={sub.href}
                        className="block px-6 py-2.5 text-[11px] font-bold text-gray-600 hover:text-[#F85606] hover:bg-gray-50 transition-colors uppercase tracking-widest"
                      >
                        {sub.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </nav>

      {/* Mobile Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-16 md:top-24 left-0 right-0 bg-white p-4 shadow-lg z-40 lg:hidden border-b border-gray-100"
          >
            <form onSubmit={handleSearch} className="relative flex items-center bg-gray-100 rounded-md overflow-hidden border border-gray-200">
              <input
                type="text"
                placeholder="পণ্য খুঁজুন..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-transparent py-3 px-4 text-sm focus:outline-none text-gray-700"
                autoFocus
              />
              <button type="submit" className="bg-[#FFB433] p-3 text-gray-800">
                <Search size={20} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Drawer (Menu) */}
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
              <div className="p-5 border-b border-border-grey flex items-center justify-between bg-gray-50">
                <h2 className="text-lg font-black uppercase tracking-tighter">MENU</h2>
                <button onClick={() => setIsMenuOpen(false)} className="text-gray-400">
                  <X size={24} />
                </button>
              </div>
              <div className="flex-grow overflow-y-auto">
                {navLinks.map((cat) => (
                  <Link 
                    key={cat.name} 
                    href={cat.href} 
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-6 py-4 text-sm font-bold text-gray-800 border-b border-gray-50 hover:bg-gray-50 hover:text-accent-orange transition-colors uppercase tracking-widest"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
              <div className="p-6 border-t border-border-grey bg-gray-50">
                <Link 
                  href={user ? "/dashboard" : "/login"} 
                  onClick={() => setIsMenuOpen(false)}
                  className="flex items-center justify-center gap-2 bg-foreground text-white py-3.5 rounded-md font-bold text-sm uppercase tracking-widest"
                >
                  <User size={20} />
                  {user ? "My Profile" : "Login"}
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* Cart Drawer */}
      <CartDrawer isOpen={isCartDrawerOpen} onClose={() => setIsCartDrawerOpen(false)} />
    </header>
  );
};

export default Header;
