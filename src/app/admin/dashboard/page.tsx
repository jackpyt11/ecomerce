"use client";

import React, { useState, useEffect } from "react";
import { ref, onValue } from "firebase/database";
import { rtdb } from "@/lib/firebase";
import { ShoppingBag, Package, Users, TrendingUp, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function DashboardOverview() {
  const [stats, setStats] = useState({
    totalOrders: 0,
    totalProducts: 0,
    totalSales: 0,
    totalCustomers: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const ordersRef = ref(rtdb, 'orders');
    const productsRef = ref(rtdb, 'products');

    const unsubscribeOrders = onValue(ordersRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const orders = Object.values(data) as { totalPrice?: number; phone?: string }[];
        const totalSales = orders.reduce((acc: number, order) => acc + (order.totalPrice || 0), 0);
        setStats(prev => ({
          ...prev,
          totalOrders: orders.length,
          totalSales: totalSales,
          totalCustomers: new Set(orders.map((o) => o.phone).filter(Boolean)).size
        }));
      }
    });

    const unsubscribeProducts = onValue(productsRef, (snapshot) => {
      if (snapshot.exists()) {
        setStats(prev => ({
          ...prev,
          totalProducts: Object.keys(snapshot.val()).length
        }));
      }
      setLoading(false);
    });

    return () => {
      unsubscribeOrders();
      unsubscribeProducts();
    };
  }, []);

  const cards = [
    { name: "Total Sales", value: `৳${stats.totalSales}`, icon: TrendingUp, color: "text-green-600", bg: "bg-green-50", trend: "+12.5%", trendUp: true },
    { name: "Total Orders", value: stats.totalOrders, icon: ShoppingBag, color: "text-blue-600", bg: "bg-blue-50", trend: "+8.2%", trendUp: true },
    { name: "Products", value: stats.totalProducts, icon: Package, color: "text-orange-600", bg: "bg-orange-50", trend: "+3.1%", trendUp: true },
    { name: "Customers", value: stats.totalCustomers, icon: Users, color: "text-purple-600", bg: "bg-purple-50", trend: "-2.4%", trendUp: false },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-[#212121] uppercase tracking-tight">Dashboard Overview</h1>
        <p className="text-[#757575] text-sm mt-1">Welcome back! Here&apos;s what&apos;s happening with your store today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card) => (
          <div key={card.name} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all group">
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${card.bg} ${card.color}`}>
                <card.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-[11px] font-bold px-2 py-1 rounded-full ${card.trendUp ? "bg-green-50 text-green-600" : "bg-red-50 text-red-600"}`}>
                {card.trendUp ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                {card.trend}
              </div>
            </div>
            <p className="text-[#757575] text-xs font-bold uppercase tracking-widest">{card.name}</p>
            <h3 className="text-2xl font-black text-[#212121] mt-1">{card.value}</h3>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        {/* Recent Orders Placeholder */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-black text-[#212121] uppercase tracking-tighter">Recent Orders</h3>
            <button className="text-[11px] font-black text-[#F85606] uppercase tracking-widest hover:underline">View All</button>
          </div>
          <div className="text-center py-12">
            <p className="text-[#757575] text-sm italic">Real-time order list will appear here.</p>
          </div>
        </div>

        {/* Low Stock Placeholder */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-black text-[#212121] uppercase tracking-tighter">Inventory Alerts</h3>
            <button className="text-[11px] font-black text-[#F85606] uppercase tracking-widest hover:underline">Manage</button>
          </div>
          <div className="text-center py-12">
            <p className="text-[#757575] text-sm italic">Low stock products will be shown here.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
