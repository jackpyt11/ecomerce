"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Star, ShoppingBag, Zap, Play, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import { Product } from "@/types";
import { cn } from "@/lib/utils";
import { useCart } from "@/context/CartContext";

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();
  
  const isInnerwear = product.category?.toLowerCase().includes('innerwear') || 
                     product.category?.toLowerCase().includes('essential');
  const isInStock = product.inStock !== false;

  const handleAddToCart = () => {
    const defaultVariant =
      (product.variantOptions && product.variantOptions.length > 0 ? product.variantOptions[0] : undefined) ||
      (product.sizes && product.sizes.length > 0 ? product.sizes[0] : undefined);
    addToCart(product, 1, defaultVariant);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative bg-white border border-border-grey rounded-md overflow-hidden flex flex-col h-full hover:border-accent-orange transition-colors duration-300"
    >
      {/* Privacy Badge for Innerwear */}
      {isInnerwear && (
        <div className="absolute top-0 left-0 right-0 z-20 bg-black/70 text-white py-1 px-2 flex items-center justify-center gap-1.5 backdrop-blur-sm">
          <ShieldCheck size={12} className="text-green-400" />
          <span className="text-[8px] font-bold uppercase tracking-tighter">Discrete Packaging</span>
        </div>
      )}

      {/* Product Image */}
      <div className="relative aspect-[1/1] w-full overflow-hidden bg-[#F5F5F5]">
        <Image
          src={product.image || "/placeholder.png"}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
        
        {/* Video Play Button Overlay */}
        {product.videoUrl && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity z-10">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#F85606] shadow-xl transform scale-90 group-hover:scale-100 transition-transform duration-300">
              <Play size={24} fill="currentColor" />
            </div>
          </div>
        )}

        {/* Circular Discount Badge - Daraz Orange */}
        {product.discount > 0 && (
          <div className="absolute top-2 right-2 w-10 h-10 flex flex-col items-center justify-center bg-[#F85606] text-white rounded-full text-[9px] font-bold leading-tight shadow-md">
            <span>৳{product.discount}</span>
            <span>OFF</span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-3 flex-grow flex flex-col gap-1 text-left">
        <Link href={`/product/${product.id}`} className="block">
          <h3 className="text-[#212121] font-medium text-[13px] md:text-sm leading-tight line-clamp-2 hover:text-[#F85606] transition-colors h-10">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-start gap-1 my-1">
          <div className="flex items-center text-[#F85606]">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={10}
                className={cn("fill-current", i >= Math.floor(product.rating) && "text-gray-200")}
              />
            ))}
          </div>
          <span className="text-[10px] text-[#757575]">({product.rating})</span>
        </div>

        <div className="flex flex-col items-start gap-0.5 mt-auto">
          <div className="flex items-baseline gap-2">
            <span className="text-[#F85606] font-bold text-lg">
              ৳{product.price}
            </span>
          </div>
          {product.oldPrice > product.price && (
            <div className="flex items-center gap-2">
              <span className="text-[#757575] text-[12px] line-through">
                ৳{product.oldPrice}
              </span>
              <span className="text-[#212121] text-[11px] font-medium">
                -{Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Buttons - Daraz Orange */}
      <div className="p-3 pt-0 flex flex-col gap-2 mt-auto">
        <Link 
          href={`/product/${product.id}`}
          className="flex items-center justify-center gap-2 bg-[#F85606] text-white py-2 rounded-md text-[11px] font-bold hover:bg-[#E04D05] transition-colors uppercase tracking-wider shadow-sm"
        >
          <Zap size={14} fill="currentColor" />
          Order Now
        </Link>
        <button 
          onClick={handleAddToCart}
          disabled={!isInStock}
          className="flex items-center justify-center gap-2 bg-white border border-[#F85606] text-[#F85606] py-1.5 rounded-md text-[11px] font-bold hover:bg-orange-50 transition-all active:scale-95 uppercase tracking-wider disabled:opacity-50 disabled:hover:bg-white"
        >
          <ShoppingBag size={14} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;
