"use client";

import React, { useState, useEffect } from "react";
import { ref, onValue, push, remove, update } from "firebase/database";
import { ref as sRef, uploadBytes, getDownloadURL } from "firebase/storage";
import { rtdb, storage } from "@/lib/firebase";
import { Plus, Search, Edit2, Trash2, X, Image as ImageIcon, Loader2, Play, Package as PackageIcon, Upload, Globe } from "lucide-react";
import Image from "next/image";

interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice: number;
  discount: number;
  category: string;
  image: string;
  description: string;
  highlights?: string[];
  descriptionSource?: string;
  videoUrl?: string;
  isCombo?: boolean;
  comboProducts?: string[];
  baseCost?: number;
  costPrice?: number;
  stockUrl?: string;
  inStock?: boolean;
  stockQuantity?: number;
  rating: number;
  sizes?: string[];
  variantLabel?: string;
  variantOptions?: string[];
  sizeGuideUrl?: string;
}

export default function ProductsManagement() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [marginPercent, setMarginPercent] = useState(20); 
  
  const categories = [
    "Mens Collection",
    "Womens Collection",
    "Combo Offers",
    "Electronics Gadgets",
    "Home Essentials",
    "Bags Collection",
    "Jewelry Accessories",
    "Special Offers"
  ];

  const availableSizes = ["S", "M", "L", "XL", "XXL", "Free Size"];

  const toCategorySlug = (category: string) =>
    category
      .toLowerCase()
      .trim()
      .replace(/\s+/g, "-")
      .replace(/[^a-z0-9-]/g, "");

  const categoryOptions = Array.from(
    new Set(
      [...categories, ...products.map((p) => p.category).filter(Boolean)]
    )
  );

  // Form State
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    oldPrice: "",
    discount: "",
    category: "",
    image: "",
    description: "",
    descriptionSource: "",
    highlights: ["", "", "", "", ""] as string[],
    videoUrl: "",
    isCombo: false,
    comboProducts: [] as string[],
    baseCost: "",
    stockUrl: "",
    inStock: true,
    stockQuantity: "",
    sizes: [] as string[],
    variantLabel: "Size",
    variantOptions: [] as string[],
    sizeGuideUrl: ""
  });

  useEffect(() => {
    const productsRef = ref(rtdb, 'products');
    const unsubscribe = onValue(productsRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const productList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        }));
        setProducts(productList);
      } else {
        setProducts([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const currentCategory = formData.category || editingProduct?.category || "";
    if (!currentCategory) {
      alert("Please select a category first.");
      return;
    }

    setUploading(true);
    try {
      const categorySlug = toCategorySlug(currentCategory) || "uncategorized";
      const storageReference = sRef(storage, `products/${categorySlug}/${Date.now()}-${file.name}`);
      await uploadBytes(storageReference, file);
      const downloadURL = await getDownloadURL(storageReference);
      setFormData(prev => ({ ...prev, image: downloadURL }));

      if (editingProduct) {
        await update(ref(rtdb, `products/${editingProduct.id}`), { image: downloadURL });
      }
    } catch (error) {
      console.error("Error uploading image:", error);
      alert("Failed to upload image.");
    } finally {
      setUploading(false);
    }
  };

  const handleBaseCostChange = (cost: string) => {
    const numericCost = parseFloat(cost) || 0;
    const calculatedPrice = Math.round(numericCost * (1 + marginPercent / 100));
    const oldPrice = formData.oldPrice ? parseFloat(formData.oldPrice) : 0;
    setFormData({
      ...formData,
      baseCost: cost,
      price: calculatedPrice.toString(),
      discount: oldPrice > calculatedPrice ? (oldPrice - calculatedPrice).toString() : "0"
    });
  };

  const handlePriceChange = (price: string) => {
    const numericPrice = parseFloat(price) || 0;
    const oldPrice = formData.oldPrice ? parseFloat(formData.oldPrice) : 0;
    setFormData({
      ...formData,
      price,
      discount: oldPrice > numericPrice ? (oldPrice - numericPrice).toString() : "0"
    });
  };

  const handleOldPriceChange = (oldPrice: string) => {
    const numericOldPrice = parseFloat(oldPrice) || 0;
    const price = formData.price ? parseFloat(formData.price) : 0;
    setFormData({
      ...formData,
      oldPrice,
      discount: numericOldPrice > price ? (numericOldPrice - price).toString() : "0"
    });
  };

  const toggleSize = (size: string) => {
    setFormData(prev => ({
      ...prev,
      sizes: prev.sizes.includes(size) 
        ? prev.sizes.filter(s => s !== size)
        : [...prev.sizes, size]
    }));
  };

  const handleOpenModal = (product: Product | null = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price.toString(),
        oldPrice: product.oldPrice?.toString() || "",
        discount: product.discount?.toString() || "0",
        category: product.category,
        image: product.image,
        description: product.description,
        descriptionSource: product.descriptionSource || "",
        highlights: [
          ...(product.highlights || []),
          "",
          "",
          "",
          "",
          ""
        ].slice(0, 5),
        videoUrl: product.videoUrl || "",
        isCombo: product.isCombo || false,
        comboProducts: product.comboProducts || [],
        baseCost: (product.baseCost ?? product.costPrice)?.toString() || "",
        stockUrl: product.stockUrl || "",
        inStock: product.inStock ?? true,
        stockQuantity: product.stockQuantity?.toString() || "",
        sizes: product.sizes || [],
        variantLabel: product.variantLabel || (product.sizes && product.sizes.length > 0 ? "Size" : "Variant"),
        variantOptions: product.variantOptions || [],
        sizeGuideUrl: product.sizeGuideUrl || ""
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: "",
        price: "",
        oldPrice: "",
        discount: "0",
        category: "",
        image: "",
        description: "",
        descriptionSource: "",
        highlights: ["", "", "", "", ""],
        videoUrl: "",
        isCombo: false,
        comboProducts: [],
        baseCost: "",
        stockUrl: "",
        inStock: true,
        stockQuantity: "",
        sizes: [],
        variantLabel: "Size",
        variantOptions: [],
        sizeGuideUrl: ""
      });
    }
    setIsModalOpen(true);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedHighlights = formData.highlights.map(h => h.trim()).filter(Boolean).slice(0, 5);
    const variantLabel = formData.variantLabel.trim();
    const computedVariantOptions =
      variantLabel.toLowerCase() === "size"
        ? formData.sizes
        : formData.variantOptions.map(v => v.trim()).filter(Boolean);

    const { stockQuantity, ...restForm } = formData;

    const productData = {
      ...restForm,
      highlights: cleanedHighlights,
      variantLabel,
      variantOptions: computedVariantOptions,
      price: parseFloat(formData.price) || 0,
      oldPrice: parseFloat(formData.oldPrice) || 0,
      baseCost: parseFloat(formData.baseCost) || 0,
      costPrice: parseFloat(formData.baseCost) || 0,
      discount: parseFloat(formData.discount) || 0,
      ...(stockQuantity ? { stockQuantity: parseInt(stockQuantity) } : {}),
      rating: editingProduct ? editingProduct.rating : 5.0
    };

    try {
      if (editingProduct) {
        await update(ref(rtdb, `products/${editingProduct.id}`), productData);
      } else {
        await push(ref(rtdb, 'products'), productData);
      }
      setIsModalOpen(false);
    } catch (error) {
      console.error("Error saving product:", error);
      alert("Failed to save product.");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await remove(ref(rtdb, `products/${id}`));
      } catch (error) {
        console.error("Error deleting product:", error);
      }
    }
  };

  const filteredProducts = products.filter(p => 
    (selectedCategory === "All" ? true : p.category === selectedCategory) &&
    (
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#212121] uppercase tracking-tight">Products Management</h1>
          <p className="text-[#757575] text-sm mt-1">Manage your inventory, prices and categories.</p>
        </div>
        <button 
          onClick={() => handleOpenModal()}
          className="bg-[#F85606] text-white px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs flex items-center gap-2 hover:bg-[#E04D05] transition-all shadow-lg active:scale-95"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col md:flex-row md:items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] text-sm transition-all"
          />
        </div>
        <div className="w-full md:w-[260px]">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] text-sm transition-all"
          >
            <option value="All">All Categories</option>
            {categoryOptions.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-[11px] font-black text-[#757575] uppercase tracking-widest">Product</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#757575] uppercase tracking-widest">Category</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#757575] uppercase tracking-widest">Price</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#757575] uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#F85606]" />
                  </td>
                </tr>
              ) : filteredProducts.length > 0 ? (
                filteredProducts.map((product) => (
                  <tr key={product.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-4">
                        <div className="relative w-12 h-12 rounded-lg overflow-hidden bg-gray-100 border border-gray-100 flex-shrink-0">
                          <Image 
                            src={product.image || "/placeholder.png"} 
                            alt={product.name} 
                            fill 
                            className="object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-[#212121] line-clamp-1">{product.name}</p>
                          <p className="text-[10px] text-[#757575] font-medium uppercase tracking-tighter">ID: {product.id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-3 py-1 bg-gray-100 text-[#757575] text-[10px] font-black rounded-full uppercase tracking-widest">
                        {product.category}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-[#F85606]">৳{product.price}</span>
                        {product.oldPrice > product.price && (
                          <span className="text-[10px] text-gray-400 line-through">৳{product.oldPrice}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => handleOpenModal(product)}
                          className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                        >
                          <Edit2 size={18} />
                        </button>
                        <button 
                          onClick={() => handleDelete(product.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-[#757575] italic text-sm">
                    No products found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <h2 className="text-xl font-black text-[#212121] uppercase tracking-tighter">
                {editingProduct ? "Edit Product" : "Add New Product"}
              </h2>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-all p-2 hover:bg-gray-200 rounded-full">
                <X size={24} />
              </button>
            </div>
            
            <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4 md:col-span-2">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Product Name</label>
                  <input 
                    required
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                    placeholder="Enter product name"
                  />
                </div>

                <div className="space-y-4">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Base Cost (৳)</label>
                  <input 
                    type="number" 
                    value={formData.baseCost}
                    onChange={(e) => handleBaseCostChange(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                    placeholder="Enter buying price"
                  />
                </div>

                <div className="space-y-4">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Profit Margin (%)</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="range" 
                      min="0" 
                      max="100" 
                      value={marginPercent}
                      onChange={(e) => {
                        const newMargin = parseInt(e.target.value);
                        setMarginPercent(newMargin);
                        const numericCost = parseFloat(formData.baseCost) || 0;
                        const calculatedPrice = Math.round(numericCost * (1 + newMargin / 100));
                        setFormData({...formData, price: calculatedPrice.toString()});
                      }}
                      className="flex-1 accent-[#F85606]"
                    />
                    <span className="font-bold text-[#F85606] min-w-[3rem] text-right">{marginPercent}%</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Sale Price (৳)</label>
                  <input 
                    required
                    type="number" 
                    value={formData.price}
                    onChange={(e) => setFormData({...formData, price: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm font-bold text-[#F85606]"
                    placeholder="850"
                  />
                </div>

                <div className="space-y-4">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Regular Price (৳)</label>
                  <input 
                    type="number" 
                    value={formData.oldPrice}
                    onChange={(e) => setFormData({...formData, oldPrice: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                    placeholder="1400"
                  />
                </div>

                <div className="space-y-4">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Category</label>
                  <select 
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                  >
                    <option value="">Select Category</option>
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-4">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Variant Type</label>
                  <select
                    value={formData.variantLabel}
                    onChange={(e) => setFormData({ ...formData, variantLabel: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                  >
                    <option value="Size">Size</option>
                    <option value="Color">Color</option>
                    <option value="Weight">Weight</option>
                    <option value="Type">Type</option>
                    <option value="Variant">Variant</option>
                  </select>
                </div>

                {formData.variantLabel.toLowerCase() === "size" ? (
                  <div className="space-y-4">
                    <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Sizes</label>
                    <div className="flex flex-wrap gap-2">
                      {availableSizes.map(size => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => toggleSize(size)}
                          className={`px-3 py-1.5 rounded-lg text-[10px] font-black transition-all ${
                            formData.sizes.includes(size)
                              ? "bg-[#F85606] text-white shadow-md scale-105"
                              : "bg-gray-100 text-[#757575] hover:bg-gray-200"
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Variant Options</label>
                    <input
                      type="text"
                      value={formData.variantOptions.join(", ")}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          variantOptions: e.target.value
                            .split(",")
                            .map(v => v.trim())
                            .filter(Boolean),
                        })
                      }
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                      placeholder="Small, Medium, Large"
                    />
                  </div>
                )}

                <div className="space-y-4">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Size Guide URL</label>
                  <input
                    type="text"
                    value={formData.sizeGuideUrl}
                    onChange={(e) => setFormData({ ...formData, sizeGuideUrl: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                    placeholder="https://..."
                  />
                </div>

                <div className="space-y-4">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Video URL (YouTube/MP4)</label>
                  <div className="relative">
                    <Play className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="text" 
                      value={formData.videoUrl}
                      onChange={(e) => setFormData({...formData, videoUrl: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                      placeholder="https://youtube.com/watch?v=..."
                    />
                  </div>
                </div>

                <div className="space-y-4 md:col-span-2 p-4 bg-orange-50 rounded-2xl border border-orange-100">
                  <div className="flex items-center justify-between mb-4">
                    <label className="flex items-center gap-2 text-[11px] font-black text-[#212121] uppercase tracking-widest">
                      <PackageIcon size={16} className="text-[#F85606]" />
                      Combo Deal Settings
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-gray-500 uppercase">Enable Combo</span>
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, isCombo: !formData.isCombo})}
                        className={`w-10 h-5 rounded-full transition-all relative ${formData.isCombo ? 'bg-[#F85606]' : 'bg-gray-300'}`}
                      >
                        <div className={`absolute top-1 w-3 h-3 bg-white rounded-full transition-all ${formData.isCombo ? 'left-6' : 'left-1'}`}></div>
                      </button>
                    </div>
                  </div>
                  
                  {formData.isCombo && (
                    <div className="space-y-3">
                      <p className="text-[10px] text-gray-500 font-medium italic">Select products to include in this combo (Multi-select holding Ctrl)</p>
                      <select 
                        multiple
                        value={formData.comboProducts}
                        onChange={(e) => {
                          const values = Array.from(e.target.selectedOptions, option => option.value);
                          setFormData({...formData, comboProducts: values});
                        }}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm min-h-[100px]"
                      >
                        {products.filter(p => p.id !== editingProduct?.id).map(p => (
                          <option key={p.id} value={p.id}>{p.name} (৳{p.price})</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <div className="space-y-4 md:col-span-2">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Stock Scraper URL</label>
                  <div className="relative">
                    <Globe className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                    <input 
                      type="text" 
                      value={formData.stockUrl}
                      onChange={(e) => setFormData({...formData, stockUrl: e.target.value})}
                      className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                      placeholder="External URL to monitor stock..."
                    />
                  </div>
                </div>

                <div className="space-y-4 md:col-span-2 p-4 bg-gray-50 rounded-2xl border border-gray-100">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-black text-[#212121] uppercase tracking-widest">Stock Status</label>
                    <button
                      type="button"
                      onClick={() => setFormData({ ...formData, inStock: !formData.inStock })}
                      className={`w-12 h-6 rounded-full transition-all relative ${formData.inStock ? "bg-green-500" : "bg-gray-300"}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${formData.inStock ? "left-7" : "left-1"}`}></div>
                    </button>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[9px] text-gray-400 uppercase font-bold">In Stock</label>
                      <div className={`px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest ${formData.inStock ? "bg-green-50 text-green-700" : "bg-red-50 text-red-600"}`}>
                        {formData.inStock ? "Available" : "Out of Stock"}
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] text-gray-400 uppercase font-bold">Quantity (Optional)</label>
                      <input
                        type="number"
                        value={formData.stockQuantity}
                        onChange={(e) => setFormData({ ...formData, stockQuantity: e.target.value })}
                        className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                        placeholder="10"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 md:col-span-2">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Product Image</label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-[9px] text-gray-400 uppercase font-bold">Upload from Device</label>
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-200 rounded-2xl hover:bg-gray-50 transition-all cursor-pointer group">
                        {uploading ? (
                          <Loader2 className="w-8 h-8 animate-spin text-[#F85606]" />
                        ) : (
                          <>
                            <Upload className="w-8 h-8 text-gray-400 group-hover:text-[#F85606] transition-colors" />
                            <span className="mt-2 text-[10px] font-bold text-gray-500">Click to upload</span>
                          </>
                        )}
                        <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                      </label>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[9px] text-gray-400 uppercase font-bold">Or Image URL</label>
                      <div className="relative h-32">
                        <ImageIcon className="absolute left-3 top-4 text-gray-400" size={18} />
                        <textarea 
                          required
                          value={formData.image}
                          onChange={(e) => setFormData({...formData, image: e.target.value})}
                          className="w-full h-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-xs resize-none"
                          placeholder="https://images.unsplash.com/..."
                        />
                      </div>
                    </div>
                  </div>
                  {formData.image && (
                    <div className="mt-4 relative w-24 h-24 rounded-xl overflow-hidden border-2 border-orange-100 shadow-md">
                      <Image src={formData.image} alt="Preview" fill className="object-cover" />
                      <button 
                        type="button"
                        onClick={() => setFormData({...formData, image: ""})}
                        className="absolute top-1 right-1 bg-red-500 text-white p-1 rounded-full shadow-lg"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  )}
                </div>

                <div className="space-y-4 md:col-span-2 p-4 bg-white rounded-2xl border border-gray-100 shadow-sm">
                  <div className="flex items-center justify-between">
                    <label className="text-[11px] font-black text-[#212121] uppercase tracking-widest">Highlights (3-5 points)</label>
                    <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                      {formData.highlights.map(h => h.trim()).filter(Boolean).length}/5
                    </span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {formData.highlights.map((value, idx) => (
                      <input
                        key={idx}
                        type="text"
                        value={value}
                        onChange={(e) => {
                          const next = [...formData.highlights];
                          next[idx] = e.target.value;
                          setFormData({ ...formData, highlights: next });
                        }}
                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                        placeholder={`Point ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-4 md:col-span-2">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">ShopBase Description (Raw)</label>
                  <textarea
                    rows={6}
                    value={formData.descriptionSource}
                    onChange={(e) => setFormData({ ...formData, descriptionSource: e.target.value })}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm resize-none"
                    placeholder="Paste long description here (optional)..."
                  />
                </div>

                <div className="space-y-4 md:col-span-2">
                  <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Description</label>
                  <textarea 
                    required
                    rows={4}
                    value={formData.description}
                    onChange={(e) => setFormData({...formData, description: e.target.value})}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm resize-none"
                    placeholder="Product details and features..."
                  />
                </div>
              </div>

              <div className="pt-6 border-t border-gray-100 flex gap-4">
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-6 py-4 bg-gray-100 text-[#757575] rounded-xl font-black uppercase tracking-widest text-xs hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  className="flex-1 px-6 py-4 bg-[#F85606] text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-[#E04D05] transition-all shadow-lg active:scale-[0.98]"
                >
                  {editingProduct ? "Update Product" : "Save Product"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
