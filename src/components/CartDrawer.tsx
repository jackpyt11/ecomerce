"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";
import Link from "next/link";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer: React.FC<CartDrawerProps> = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 w-full max-w-[400px] bg-white z-[110] shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <ShoppingBag size={24} className="text-[#F85606]" />
                  <span className="absolute -top-2 -right-2 bg-[#F85606] text-white text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-white">
                    {totalItems}
                  </span>
                </div>
                <h2 className="text-lg font-black uppercase tracking-tighter text-[#212121]">Shopping Cart</h2>
              </div>
              <button 
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-xl text-gray-400 hover:text-gray-600 transition-all"
              >
                <X size={24} />
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6">
              {cart.length > 0 ? (
                cart.map((item) => (
                  <div key={`${item.id}-${item.variant}`} className="flex gap-4 group">
                    <div className="relative w-20 h-20 bg-gray-50 rounded-xl overflow-hidden border border-gray-100 flex-shrink-0">
                      {item.image ? (
                        <Image src={item.image} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                          <ShoppingBag size={24} />
                        </div>
                      )}
                    </div>
                    <div className="flex-grow space-y-2">
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="text-xs font-bold text-[#212121] uppercase tracking-tight line-clamp-2">{item.name}</h3>
                        <button 
                          onClick={() => removeFromCart(item.id, item.variant)}
                          className="text-gray-300 hover:text-red-500 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      {item.variant && (
                        <p className="text-[10px] font-black text-[#F85606] uppercase tracking-widest">{item.variant}</p>
                      )}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center border border-gray-100 rounded-lg overflow-hidden bg-gray-50">
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity - 1, item.variant)}
                            className="p-1.5 hover:bg-white text-gray-500 transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center text-xs font-black">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, item.quantity + 1, item.variant)}
                            className="p-1.5 hover:bg-white text-gray-500 transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        <p className="text-sm font-black text-[#212121]">৳{item.price * item.quantity}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-200">
                    <ShoppingBag size={40} />
                  </div>
                  <div>
                    <h3 className="text-sm font-black text-[#212121] uppercase tracking-widest">Your cart is empty</h3>
                  <p className="text-[11px] text-[#757575] font-medium mt-1">Looks like you haven&apos;t added anything yet.</p>
                  </div>
                  <button 
                    onClick={onClose}
                    className="px-8 py-3 bg-[#F85606] text-white rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-orange-100 active:scale-95 transition-all"
                  >
                    Start Shopping
                  </button>
                </div>
              )}
            </div>

            {/* Footer */}
            {cart.length > 0 && (
              <div className="p-6 border-t border-gray-100 space-y-4 bg-gray-50/30">
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-[#757575] font-medium">Subtotal</span>
                    <span className="font-bold text-[#212121]">৳{totalPrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-[#757575] font-medium">Delivery Fee</span>
                    <span className="font-bold text-green-600">Free</span>
                  </div>
                  <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                    <span className="text-base font-black text-[#212121] uppercase tracking-widest">Total</span>
                    <span className="text-2xl font-black text-[#F85606]">৳{totalPrice}</span>
                  </div>
                </div>
                
                <div className="grid grid-cols-1 gap-3">
                  <Link 
                    href="/checkout"
                    onClick={onClose}
                    className="w-full py-4 bg-[#F85606] text-white rounded-xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-[#E04D05] transition-all shadow-xl shadow-orange-100 active:scale-95"
                  >
                    Checkout Now
                    <ArrowRight size={14} />
                  </Link>
                  <Link 
                    href="/cart"
                    onClick={onClose}
                    className="w-full py-4 bg-white text-[#212121] border-2 border-gray-100 rounded-xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-gray-50 transition-all active:scale-95"
                  >
                    View Full Cart
                  </Link>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default CartDrawer;
