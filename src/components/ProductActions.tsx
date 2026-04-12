"use client";

import React, { useState } from "react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import { ShoppingCart, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

interface ProductActionsProps {
  product: Product;
}

const ProductActions: React.FC<ProductActionsProps> = ({ product }) => {
  const router = useRouter();
  const { addToCart, setIsCartDrawerOpen } = useCart();
  const isInStock = product.inStock !== false;
  const variantLabel = product.variantLabel || (product.sizes && product.sizes.length > 0 ? "Size" : "");
  const variantOptions = (product.variantOptions && product.variantOptions.length > 0
    ? product.variantOptions
    : product.sizes) || [];
  const [selectedVariant, setSelectedVariant] = useState<string>(variantOptions[0] || "");

  const handleAddToCart = () => {
    addToCart(product, 1, selectedVariant);
    setIsCartDrawerOpen(true);
  };

  const handleBuyNow = () => {
    addToCart(product, 1, selectedVariant);
    router.push("/checkout");
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Size Selection */}
      {variantOptions.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-black text-[#212121] uppercase tracking-[0.2em]">
              {variantLabel ? `Select ${variantLabel}` : "Select Option"}
            </h4>
            {product.sizeGuideUrl && variantLabel.toLowerCase() === "size" && (
              <a
                href={product.sizeGuideUrl}
                target="_blank"
                rel="noreferrer"
                className="text-[10px] font-bold text-accent-orange uppercase tracking-widest hover:underline"
              >
                Size Guide
              </a>
            )}
          </div>
          <div className="flex flex-wrap gap-3">
            {variantOptions.map((opt: string) => (
              <button
                key={opt}
                onClick={() => setSelectedVariant(opt)}
                className={cn(
                  "min-w-[56px] h-12 flex items-center justify-center border-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95",
                  selectedVariant === opt
                    ? "border-accent-orange text-accent-orange bg-orange-50 shadow-sm"
                    : "border-border-grey text-gray-600 hover:border-gray-400"
                )}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Cart Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleBuyNow}
          disabled={!isInStock}
          className="flex-1 bg-[#F85606] text-white font-black py-5 rounded-xl hover:bg-[#E04D05] transition-all flex items-center justify-center gap-3 uppercase tracking-[0.2em] text-sm shadow-xl shadow-orange-100 active:scale-[0.98]"
        >
          <Zap size={20} fill="currentColor" />
          অর্ডার করুন
        </button>
        
        <button
          onClick={handleAddToCart}
          disabled={!isInStock}
          className="flex-1 bg-white border-2 border-[#F85606] text-[#F85606] font-black py-4 rounded-xl hover:bg-orange-50 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm disabled:opacity-50 disabled:hover:bg-white"
        >
          <ShoppingCart size={20} />
          কার্টে যোগ
        </button>
      </div>

      {!isInStock && (
        <div className="bg-red-50 border border-red-100 p-6 rounded-lg text-center">
          <p className="text-sm font-black text-red-700 uppercase tracking-widest">Out of Stock</p>
          <p className="text-xs text-red-600 font-medium mt-2">এই পণ্যটি বর্তমানে স্টকে নেই।</p>
        </div>
      )}
    </div>
  );
};

export default ProductActions;
