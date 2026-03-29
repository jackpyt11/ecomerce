"use client";

import React from "react";
import Link from "next/link";
import { Home, ShoppingBag, User, Store, LayoutGrid } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { label: "Home", icon: Home, href: "/" },
  { label: "Categories", icon: LayoutGrid, href: "/shop" },
  { label: "Cart", icon: ShoppingBag, href: "/cart" },
  { label: "Account", icon: User, href: "/dashboard" },
];

const MobileNavbar = () => {
  const { totalItems, setIsCartDrawerOpen } = useCart();
  const { user } = useAuth();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-[100] lg:hidden bg-white border-t border-gray-100 shadow-[0_-4px_15px_rgba(0,0,0,0.08)] pb-safe">
      <div className="flex items-center justify-around h-16">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isCart = item.label === "Cart";
          const isAccount = item.label === "Account";
          const href = isAccount && !user ? "/login" : item.href;

          if (isCart) {
            return (
              <button
                key={item.label}
                onClick={() => setIsCartDrawerOpen(true)}
                className="flex flex-col items-center justify-center gap-1 min-w-[70px] relative"
              >
                <div className="text-gray-600 active:text-[#F85606] transition-colors">
                  <Icon size={22} strokeWidth={2.5} />
                  {totalItems > 0 && (
                    <span className="absolute top-1 right-5 bg-[#F85606] text-white text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                      {totalItems}
                    </span>
                  )}
                </div>
                <span className="text-[10px] font-black text-[#757575] uppercase tracking-tighter">
                  {item.label}
                </span>
              </button>
            );
          }

          return (
            <Link
              key={item.label}
              href={href}
              className="flex flex-col items-center justify-center gap-1 min-w-[70px]"
            >
              <div className="text-gray-600 active:text-[#F85606] transition-colors">
                <Icon size={22} strokeWidth={2.5} />
              </div>
              <span className="text-[10px] font-black text-[#757575] uppercase tracking-tighter">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileNavbar;
