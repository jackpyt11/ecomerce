"use client";

import React, { useState, useEffect, use } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { ref, onValue } from "firebase/database";
import { rtdb } from "@/lib/firebase";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MobileNavbar from "@/components/MobileNavbar";
import { 
  ChevronLeft, 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  MapPin, 
  Phone, 
  User,
  ShoppingBag,
  ArrowRight
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface PageProps {
  params: Promise<{ id: string }>;
}

interface OrderItem {
  productId: string;
  productName: string;
  price: number;
  quantity?: number;
  variant?: string;
  image?: string;
}

interface OrderData {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  totalPrice: number;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  timestamp: number;
  userEmail?: string;
  items?: OrderItem[];
  productDetails?: {
    productId: string;
    productName: string;
    price: number;
    variant?: string;
  };
}

export default function OrderDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const { user, loading: authLoading } = useAuth();
  const router = useRouter();
  const [order, setOrder] = useState<OrderData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!authLoading && !user) {
      router.push("/login");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (user?.email && id) {
      const orderRef = ref(rtdb, `orders/${id}`);
      const unsubscribe = onValue(orderRef, (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          // Check if the order belongs to this user
          if (data.userEmail === user.email || data.phone === user.phoneNumber) {
            setOrder({ id, ...data } as OrderData);
          } else {
            // If not authorized to view this order
            setOrder(null);
          }
        } else {
          setOrder(null);
        }
        setLoading(false);
      });
      return () => unsubscribe();
    }
  }, [user, id]);

  if (authLoading || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-[#F85606]"></div>
      </div>
    );
  }

  if (!order) {
    return (
      <main className="min-h-screen bg-white">
        <Header />
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-300">
            <Package size={40} />
          </div>
          <h1 className="text-2xl font-black text-[#212121] uppercase tracking-tighter mb-4">অর্ডারটি পাওয়া যায়নি</h1>
          <p className="text-[#757575] mb-8">দুঃখিত, আপনার কাঙ্ক্ষিত অর্ডারটি খুঁজে পাওয়া যায়নি অথবা আপনি এটি দেখার অনুমতি রাখেন না।</p>
          <Link 
            href="/dashboard" 
            className="inline-flex items-center gap-2 bg-[#F85606] text-white px-8 py-3 rounded-lg font-black uppercase tracking-widest text-xs shadow-lg hover:bg-[#E04D05] transition-all"
          >
            <ChevronLeft size={16} />
            ড্যাশবোর্ডে ফিরে যান
          </Link>
        </div>
        <Footer />
        <MobileNavbar />
      </main>
    );
  }

  const steps = [
    { label: "Order Placed", icon: Clock, status: "pending", desc: "অর্ডার সফলভাবে দেওয়া হয়েছে" },
    { label: "Processing", icon: Package, status: "processing", desc: "প্যাকেজিং হচ্ছে" },
    { label: "On the Way", icon: Truck, status: "shipped", desc: "কুরিয়ারে দেওয়া হয়েছে" },
    { label: "Delivered", icon: CheckCircle, status: "delivered", desc: "সফলভাবে পৌঁছেছে" },
  ];

  const currentStepIndex = steps.findIndex(s => s.status === order.status);

  return (
    <main className="min-h-screen bg-[#F5F5F5] pb-24 lg:pb-0">
      <Header />
      
      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Back Link */}
        <Link 
          href="/dashboard" 
          className="inline-flex items-center gap-1 text-xs font-black text-[#757575] uppercase tracking-widest hover:text-[#F85606] mb-8 transition-colors"
        >
          <ChevronLeft size={16} />
          Back to Dashboard
        </Link>

        {/* Order Header Card */}
        <div className="bg-white rounded-2xl p-6 md:p-8 border border-gray-100 shadow-sm mb-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-1">
                <h1 className="text-xl md:text-2xl font-black text-[#212121] uppercase tracking-tighter">
                  Order #{order.id.slice(-8).toUpperCase()}
                </h1>
                <span className={`px-3 py-1 text-[10px] font-black uppercase rounded-full ${
                  order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                  order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                  'bg-orange-100 text-[#F85606]'
                }`}>
                  {order.status}
                </span>
              </div>
              <p className="text-xs font-bold text-[#757575]">
                Placed on {order.timestamp ? new Date(order.timestamp).toLocaleString('bn-BD') : 'N/A'}
              </p>
            </div>
            <div className="text-left md:text-right">
              <p className="text-[10px] font-black text-[#757575] uppercase tracking-widest mb-1">Total Amount</p>
              <p className="text-2xl font-black text-[#F85606]">৳{order.totalPrice}</p>
            </div>
          </div>

          {/* Progress Tracker */}
          <div className="relative pt-4 pb-8">
            <div className="absolute top-[4.25rem] left-0 w-full h-1 bg-gray-100 rounded-full hidden md:block">
              <div 
                className="h-full bg-[#F85606] rounded-full transition-all duration-1000"
                style={{ width: `${(Math.max(0, currentStepIndex) / (steps.length - 1)) * 100}%` }}
              />
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10">
              {steps.map((step, index) => {
                const Icon = step.icon;
                const isActive = index <= currentStepIndex;
                const isCurrent = index === currentStepIndex;
                
                return (
                  <div key={step.label} className="flex flex-col items-center text-center group">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 transition-all duration-500 border-4 ${
                      isActive 
                        ? 'bg-[#F85606] text-white border-white shadow-lg scale-110' 
                        : 'bg-white text-gray-300 border-gray-50'
                    }`}>
                      <Icon size={20} />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className={`text-[10px] font-black uppercase tracking-widest ${
                        isActive ? 'text-[#212121]' : 'text-gray-400'
                      }`}>
                        {step.label}
                      </span>
                      <span className="text-[8px] font-medium text-gray-400 max-w-[100px]">
                        {step.desc}
                      </span>
                      {index === 0 && order.timestamp && (
                        <span className="text-[8px] font-black text-[#F85606]">
                          {new Date(order.timestamp).toLocaleDateString('bn-BD')}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Product & Shipping */}
          <div className="lg:col-span-2 space-y-6">
            {/* Items Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex items-center gap-3">
                <ShoppingBag size={20} className="text-[#F85606]" />
                <h2 className="text-sm font-black text-[#212121] uppercase tracking-widest">Order Items</h2>
              </div>
              <div className="divide-y divide-gray-50">
                {order.items ? order.items.map((item, idx: number) => (
                  <div key={idx} className="p-6 flex items-center gap-4">
                    <div className="relative w-16 h-16 bg-gray-50 rounded-lg overflow-hidden border border-gray-100 flex-shrink-0">
                      {item.image ? (
                        <Image src={item.image} alt={item.productName} fill className="object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-300">
                          <Package size={24} />
                        </div>
                      )}
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-sm font-bold text-[#212121] uppercase tracking-tight">{item.productName}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <p className="text-xs text-[#757575] font-bold">Qty: {item.quantity || 1}</p>
                        {item.variant && (
                          <span className="text-[10px] font-black text-[#F85606] uppercase tracking-widest bg-orange-50 px-2 py-0.5 rounded-md">Size: {item.variant}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-[#212121]">৳{item.price}</p>
                    </div>
                  </div>
                )) : order.productDetails && (
                  <div className="p-6 flex items-center gap-4">
                    <div className="relative w-16 h-16 bg-gray-50 rounded-lg overflow-hidden border border-gray-100 flex-shrink-0">
                      <div className="w-full h-full flex items-center justify-center text-gray-300">
                        <Package size={24} />
                      </div>
                    </div>
                    <div className="flex-grow">
                      <h3 className="text-sm font-bold text-[#212121] uppercase tracking-tight">{order.productDetails.productName}</h3>
                      <div className="flex items-center gap-3 mt-1">
                        <p className="text-xs text-[#757575] font-bold">Qty: 1</p>
                        {order.productDetails.variant && (
                          <span className="text-[10px] font-black text-[#F85606] uppercase tracking-widest bg-orange-50 px-2 py-0.5 rounded-md">Size: {order.productDetails.variant}</span>
                        )}
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-black text-[#212121]">৳{order.productDetails.price}</p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Shipping Info Card */}
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
              <div className="p-6 border-b border-gray-100 flex items-center gap-3">
                <MapPin size={20} className="text-[#F85606]" />
                <h2 className="text-sm font-black text-[#212121] uppercase tracking-widest">Shipping Information</h2>
              </div>
              <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-[#F85606] flex-shrink-0">
                      <User size={16} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-[#757575] uppercase tracking-widest mb-1">Customer Name</p>
                      <p className="text-sm font-bold text-[#212121]">{order.customerName}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-[#F85606] flex-shrink-0">
                      <Phone size={16} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-[#757575] uppercase tracking-widest mb-1">Phone Number</p>
                      <p className="text-sm font-bold text-[#212121]">{order.phone}</p>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-[#F85606] flex-shrink-0">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-[#757575] uppercase tracking-widest mb-1">Delivery Address</p>
                    <p className="text-sm font-medium text-[#212121] leading-relaxed">{order.address}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden sticky top-24">
              <div className="p-6 border-b border-gray-100">
                <h2 className="text-sm font-black text-[#212121] uppercase tracking-widest">Order Summary</h2>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#757575] font-medium">Subtotal</span>
                  <span className="font-bold text-[#212121]">৳{order.totalPrice}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#757575] font-medium">Delivery Fee</span>
                  <span className="font-bold text-green-600">Free</span>
                </div>
                <div className="pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-sm font-black text-[#212121] uppercase tracking-widest">Total</span>
                  <span className="text-xl font-black text-[#F85606]">৳{order.totalPrice}</span>
                </div>
                
                <div className="mt-8 p-4 bg-orange-50 rounded-xl border border-orange-100 flex items-start gap-3">
                  <div className="text-[#F85606] pt-0.5">
                    <Clock size={16} />
                  </div>
                  <p className="text-[10px] text-orange-800 font-medium leading-relaxed italic">
                    Your order is being processed. Our team will call you shortly to confirm the delivery.
                  </p>
                </div>

                <Link 
                  href="/shop"
                  className="w-full mt-6 py-4 bg-[#212121] text-white rounded-xl font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-2 hover:bg-black transition-all shadow-lg active:scale-95"
                >
                  Continue Shopping
                  <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
      <MobileNavbar />
    </main>
  );
}
