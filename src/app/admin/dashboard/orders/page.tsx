"use client";

import React, { useState, useEffect } from "react";
import { ref, onValue, update, remove } from "firebase/database";
import { rtdb } from "@/lib/firebase";
import { Search, Eye, Trash2, CheckCircle, Truck, XCircle, Loader2, Phone, MapPin, Clock, Package } from "lucide-react";

interface Order {
  id: string;
  customerName: string;
  phone: string;
  address: string;
  totalPrice: number;
  status: string;
  timestamp: number;
  userId?: string;
  items?: {
    productId: string;
    productName: string;
    price: number;
    quantity: number;
    variant?: string;
  }[];
  productDetails?: {
    productId: string;
    productName: string;
    price: number;
    variant?: string;
  };
}

export default function OrdersManagement() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  useEffect(() => {
    const ordersRef = ref(rtdb, 'orders');
    const unsubscribe = onValue(ordersRef, (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        const orderList = Object.keys(data).map(key => ({
          id: key,
          ...data[key]
        })).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
        setOrders(orderList);
      } else {
        setOrders([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const updateStatus = async (order: Order, newStatus: string) => {
    try {
      // 1. Update Global Orders Node
      await update(ref(rtdb, `orders/${order.id}`), { status: newStatus });
      
      // 2. Update User's Private Orders Node if it exists
      if (order.userId) {
        await update(ref(rtdb, `users/${order.userId}/orders/${order.id}`), { status: newStatus });
      }
    } catch (error) {
      console.error("Error updating status:", error);
    }
  };

  const deleteOrder = async (order: Order) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      try {
        // 1. Delete from Global Orders Node
        await remove(ref(rtdb, `orders/${order.id}`));
        
        // 2. Delete from User's Private Orders Node if it exists
        if (order.userId) {
          await remove(ref(rtdb, `users/${order.userId}/orders/${order.id}`));
        }
      } catch (error) {
        console.error("Error deleting order:", error);
      }
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "pending": return <Clock className="text-orange-500" size={16} />;
      case "processing": return <Loader2 className="text-blue-500 animate-spin" size={16} />;
      case "shipped": return <Truck className="text-purple-500" size={16} />;
      case "delivered": return <CheckCircle className="text-green-500" size={16} />;
      case "cancelled": return <XCircle className="text-red-500" size={16} />;
      default: return null;
    }
  };

  const filteredOrders = orders.filter(o => 
    o.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    o.phone.includes(searchQuery) ||
    o.id.includes(searchQuery)
  );

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-[#212121] uppercase tracking-tight">Orders Management</h1>
        <p className="text-[#757575] text-sm mt-1">Track and process your customer orders in real-time.</p>
      </div>

      {/* Toolbar */}
      <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex flex-col sm:flex-row items-center gap-4">
        <div className="relative flex-1 w-full">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, phone or order ID..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] text-sm transition-all"
          />
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                <th className="px-6 py-4 text-[11px] font-black text-[#757575] uppercase tracking-widest">Order ID</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#757575] uppercase tracking-widest">Customer</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#757575] uppercase tracking-widest">Amount</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#757575] uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[11px] font-black text-[#757575] uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#F85606]" />
                  </td>
                </tr>
              ) : filteredOrders.length > 0 ? (
                filteredOrders.map((order) => (
                  <tr key={order.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-6 py-4">
                      <span className="text-xs font-black text-[#212121]">#{order.id.slice(-8).toUpperCase()}</span>
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {order.timestamp ? new Date(order.timestamp).toLocaleDateString() : 'N/A'}
                      </p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm font-bold text-[#212121]">{order.customerName}</p>
                      <p className="text-[10px] text-[#757575]">{order.phone}</p>
                    </td>
                    <td className="px-6 py-4">
                      <span className="text-sm font-black text-[#F85606]">৳{order.totalPrice}</span>
                    </td>
                    <td className="px-6 py-4">
                      <select 
                        value={order.status}
                        onChange={(e) => updateStatus(order, e.target.value)}
                        className={`text-[10px] font-black uppercase px-3 py-1.5 rounded-full border-none focus:ring-0 cursor-pointer ${
                          order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                          order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                          order.status === 'pending' ? 'bg-orange-100 text-orange-700' :
                          'bg-blue-100 text-blue-700'
                        }`}
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => setSelectedOrder(order)}
                          className="p-2 text-blue-500 hover:bg-blue-50 rounded-lg transition-all"
                        >
                          <Eye size={18} />
                        </button>
                        <button 
                          onClick={() => deleteOrder(order)}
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
                  <td colSpan={5} className="px-6 py-12 text-center text-[#757575] italic text-sm">
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white w-full max-w-xl rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between bg-gray-50">
              <h2 className="text-xl font-black text-[#212121] uppercase tracking-tighter">Order Details</h2>
              <button onClick={() => setSelectedOrder(null)} className="text-gray-400 hover:text-gray-600 transition-all p-2 hover:bg-gray-200 rounded-full">
                <XCircle size={24} />
              </button>
            </div>
            
            <div className="p-8 space-y-8">
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[11px] font-black text-[#757575] uppercase tracking-widest">
                    <Clock size={14} /> Order Date
                  </div>
                  <p className="text-sm font-bold text-[#212121]">
                    {selectedOrder.timestamp ? new Date(selectedOrder.timestamp).toLocaleString() : 'N/A'}
                  </p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-[11px] font-black text-[#757575] uppercase tracking-widest">
                    <CheckCircle size={14} /> Status
                  </div>
                  <span className={`inline-block px-3 py-1 text-[10px] font-black uppercase rounded-full ${
                    selectedOrder.status === 'delivered' ? 'bg-green-100 text-green-700' :
                    selectedOrder.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                    'bg-orange-100 text-orange-700'
                  }`}>
                    {selectedOrder.status}
                  </span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[11px] font-black text-[#757575] uppercase tracking-widest">
                  <MapPin size={14} /> Shipping Info
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
                  <p className="text-sm font-black text-[#212121] mb-1">{selectedOrder.customerName}</p>
                  <div className="flex items-center gap-2 text-xs text-[#757575] mb-2 font-bold">
                    <Phone size={12} className="text-[#F85606]" /> {selectedOrder.phone}
                  </div>
                  <p className="text-xs text-[#757575] leading-relaxed">{selectedOrder.address}</p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[11px] font-black text-[#757575] uppercase tracking-widest">
                  <Package size={14} /> Product Details
                </div>
                <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100 divide-y divide-gray-200">
                  {selectedOrder.items ? selectedOrder.items.map((item, idx) => (
                    <div key={idx} className="py-3 first:pt-0 last:pb-0">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-sm font-bold text-[#212121]">{item.productName}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-[10px] text-[#757575] font-bold">Qty: {item.quantity}</span>
                            {item.variant && (
                              <span className="text-[10px] font-black text-[#F85606] uppercase tracking-widest">Size: {item.variant}</span>
                            )}
                          </div>
                        </div>
                        <p className="text-sm font-black text-[#F85606]">৳{item.price * item.quantity}</p>
                      </div>
                    </div>
                  )) : selectedOrder.productDetails && (
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm font-bold text-[#212121]">{selectedOrder.productDetails.productName}</p>
                        {selectedOrder.productDetails.variant && (
                          <p className="text-[10px] font-black text-[#F85606] uppercase tracking-widest mt-1">Size: {selectedOrder.productDetails.variant}</p>
                        )}
                      </div>
                      <p className="text-sm font-black text-[#F85606]">৳{selectedOrder.totalPrice}</p>
                    </div>
                  )}
                </div>
              </div>

              <button 
                onClick={() => setSelectedOrder(null)}
                className="w-full py-4 bg-[#212121] text-white rounded-xl font-black uppercase tracking-widest text-xs hover:bg-black transition-all"
              >
                Close Details
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
