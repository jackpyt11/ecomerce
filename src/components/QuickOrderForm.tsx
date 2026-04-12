"use client";

import React, { useState } from "react";
import { ref, push, set } from "firebase/database";
import { rtdb } from "@/lib/firebase";
import { Product, Order } from "@/types";
import { motion } from "framer-motion";
import { CheckCircle2, ShoppingBag } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

interface QuickOrderFormProps {
  product: Product;
  selectedVariant?: string;
}

const QuickOrderForm: React.FC<QuickOrderFormProps> = ({ product, selectedVariant }) => {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const orderData: Order = {
        customerName: formData.name,
        phone: formData.phone,
        address: formData.address,
        items: [{
          productId: product.id,
          productName: product.name,
          price: product.price,
          quantity: 1,
          variant: selectedVariant
        }],
        productDetails: {
          productId: product.id,
          productName: product.name,
          price: product.price,
          variant: selectedVariant
        },
        totalPrice: product.price,
        status: "pending",
        timestamp: Date.now(),
        userEmail: user?.email || "",
        userId: user?.uid || "",
      };

      // 1. Save to Global Orders Node for Admin
      const ordersRef = ref(rtdb, "orders");
      const newOrderRef = push(ordersRef);
      await set(newOrderRef, orderData);

      // 2. Save to User's Private Orders Node for Customer Dashboard
      if (user?.uid) {
        const userOrderRef = ref(rtdb, `users/${user.uid}/orders/${newOrderRef.key}`);
        await set(userOrderRef, orderData);
      }

      setSuccess(true);
    } catch (error) {
      console.error("Error saving order to RTDB:", error);
      alert("অর্ডার করার সময় সমস্যা হয়েছে। আবার চেষ্টা করুন।");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-green-50 border border-green-100 p-8 rounded-lg flex flex-col items-center justify-center text-center gap-4"
      >
        <CheckCircle2 size={64} className="text-green-500" />
        <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">অর্ডার সফল হয়েছে!</h3>
        <p className="text-gray-600 text-sm">অর্ডারটি নিশ্চিত করতে আমরা শীঘ্রই আপনার সাথে যোগাযোগ করবো।</p>
        <button
          onClick={() => setSuccess(false)}
          className="mt-4 text-accent-orange font-bold underline text-sm uppercase"
        >
          আরেকটি অর্ডার করুন
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white border border-border-grey p-6 rounded-lg">
      <h3 className="text-lg font-black text-gray-900 mb-6 uppercase tracking-tighter flex items-center gap-2">
        <ShoppingBag size={20} className="text-accent-orange" />
        দ্রুত অর্ডার করুন
      </h3>
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
            আপনার নাম
          </label>
          <input
            required
            type="text"
            placeholder="আপনার পূর্ণ নাম লিখুন"
            className="w-full bg-white border border-border-grey rounded-md px-4 py-3 text-sm focus:outline-none focus:border-accent-orange transition-colors"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
            ফোন নাম্বার
          </label>
          <input
            required
            type="tel"
            placeholder="01XXXXXXXXX"
            className="w-full bg-white border border-border-grey rounded-md px-4 py-3 text-sm focus:outline-none focus:border-accent-orange transition-colors"
            value={formData.phone}
            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-xs font-bold text-gray-700 uppercase tracking-wider">
            ডেলিভারি ঠিকানা
          </label>
          <textarea
            required
            placeholder="আপনার বিস্তারিত ঠিকানা লিখুন"
            rows={3}
            className="w-full bg-white border border-border-grey rounded-md px-4 py-3 text-sm focus:outline-none focus:border-accent-orange transition-colors resize-none"
            value={formData.address}
            onChange={(e) => setFormData({ ...formData, address: e.target.value })}
          />
        </div>

        <button
          disabled={loading}
          type="submit"
          className="w-full bg-accent-orange text-white font-black py-4 rounded-md mt-2 hover:bg-accent-orange-hover transition-all duration-300 flex items-center justify-center gap-2 uppercase tracking-widest disabled:opacity-50"
        >
          {loading ? (
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            "অর্ডার কনফার্ম করুন"
          )}
        </button>
      </form>
    </div>
  );
};

export default QuickOrderForm;
