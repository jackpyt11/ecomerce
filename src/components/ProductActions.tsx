"use client";

import React, { useState } from "react";
import { Product } from "@/types";
import { useCart } from "@/context/CartContext";
import QuickOrderForm from "./QuickOrderForm";
import { ShoppingCart, Zap } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProductActionsProps {
  product: Product;
}

const ProductActions: React.FC<ProductActionsProps> = ({ product }) => {
  const { addToCart, setIsCartDrawerOpen } = useCart();
  const [selectedSize, setSelectedSize] = useState<string>(
    product.sizes && product.sizes.length > 0 ? product.sizes[0] : ""
  );

  const handleAddToCart = () => {
    addToCart(product, 1, selectedSize);
    setIsCartDrawerOpen(true);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Size Selection */}
      {product.sizes && product.sizes.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-[11px] font-black text-[#212121] uppercase tracking-[0.2em]">Select Size</h4>
            <button className="text-[10px] font-bold text-accent-orange uppercase tracking-widest hover:underline">Size Guide</button>
          </div>
          <div className="flex flex-wrap gap-3">
            {product.sizes.map((size: string) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={cn(
                  "min-w-[56px] h-12 flex items-center justify-center border-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all active:scale-95",
                  selectedSize === size
                    ? "border-accent-orange text-accent-orange bg-orange-50 shadow-sm"
                    : "border-border-grey text-gray-600 hover:border-gray-400"
                )}
              >
                {size}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Cart Actions */}
      <div className="flex flex-col sm:flex-row gap-4">
        <button
          onClick={handleAddToCart}
          className="flex-1 bg-white border-2 border-accent-orange text-accent-orange font-black py-4 rounded-xl hover:bg-orange-50 transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm"
        >
          <ShoppingCart size={20} />
          Add to Cart
        </button>
      </div>

      {/* Quick Order Form */}
      <QuickOrderForm product={product} selectedSize={selectedSize} />
    </div>
  );
};

export default ProductActions;
