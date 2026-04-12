"use client";

import React, { useState, useEffect } from "react";
import { ref, onValue, update } from "firebase/database";
import { rtdb } from "@/lib/firebase";
import { 
  Users, 
  Search, 
  Eye, 
  Trash2, 
  ShoppingBag, 
  Phone, 
  Mail, 
  MapPin, 
  X,
  Loader2,
  Package
} from "lucide-react";

interface CustomerOrder {
  id: string;
  totalPrice?: number;
  timestamp?: number;
  status?: string;
}

interface CustomerAddress {
  label?: string;
  name?: string;
  phone?: string;
  address?: string;
  isDefault?: boolean;
}

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  totalOrders: number;
  totalSpent: number;
  status: "active" | "blocked";
  lastOrderDate?: number;
  addresses?: CustomerAddress[];
  orders?: CustomerOrder[];
}

export default function CustomersManagement() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);

  useEffect(() => {
    const usersRef = ref(rtdb, 'users');
    const unsubscribe = onValue(usersRef, (snapshot) => {
      if (snapshot.exists()) {
        const usersData = snapshot.val();
        const customerList = Object.keys(usersData).map(uid => {
          const userData = usersData[uid];
          const profile = userData.profile || {};
          const orders = userData.orders
            ? (Object.keys(userData.orders).map((orderId) => ({
                id: orderId,
                ...(userData.orders[orderId] as Omit<CustomerOrder, "id">),
              })) as CustomerOrder[])
            : [];
          
          return {
            id: uid,
            name: profile.name || uid.slice(0, 8),
            email: profile.email || "N/A",
            phone: profile.phone || "N/A",
            status: profile.status || "active",
            totalOrders: orders.length,
            totalSpent: orders.reduce((sum: number, order) => sum + (order.totalPrice || 0), 0),
            lastOrderDate: orders.length > 0 ? Math.max(...orders.map((o) => o.timestamp || 0)) : undefined,
            addresses: userData.addresses ? (Object.values(userData.addresses) as CustomerAddress[]) : [],
            orders: orders.sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0))
          };
        });
        setCustomers(customerList);
      } else {
        setCustomers([]);
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const toggleStatus = async (customer: Customer) => {
    const newStatus = customer.status === "active" ? "blocked" : "active";
    if (window.confirm(`Are you sure you want to ${newStatus} this customer?`)) {
      try {
        await update(ref(rtdb, `users/${customer.id}/profile`), { status: newStatus });
      } catch (error) {
        console.error("Error toggling status:", error);
      }
    }
  };

  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.phone.includes(searchQuery)
  );

  return (
    <div className="space-y-8 p-6 md:p-8 bg-[#F5F5F5] min-h-screen">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-[#212121] uppercase tracking-tight flex items-center gap-3">
            <Users size={32} className="text-[#F85606]" />
            Customers Management
          </h1>
          <p className="text-[#757575] text-sm mt-1 font-medium italic">Manage your registered customers and track their shopping history.</p>
        </div>
        
        <div className="relative w-full md:w-96 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#F85606] transition-colors" size={18} />
          <input 
            type="text" 
            placeholder="Search by name, email, or phone..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-gray-100 rounded-2xl focus:outline-none focus:border-[#F85606] text-sm font-bold shadow-sm transition-all"
          />
        </div>
      </div>

      {/* Customers List Table */}
      <div className="bg-white rounded-[2.5rem] border border-gray-100 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-gray-50/50 border-b border-gray-100">
                <th className="px-8 py-5 text-[10px] font-black text-[#757575] uppercase tracking-widest">Customer</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#757575] uppercase tracking-widest text-center">Total Orders</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#757575] uppercase tracking-widest text-center">Total Spent</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#757575] uppercase tracking-widest text-center">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-[#757575] uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <Loader2 className="w-10 h-10 animate-spin mx-auto text-[#F85606]" />
                    <p className="text-xs font-black uppercase text-[#757575] mt-4 tracking-widest">Loading Customers...</p>
                  </td>
                </tr>
              ) : filteredCustomers.length > 0 ? (
                filteredCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-gray-50/50 transition-all group">
                    <td className="px-8 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-[#F85606]/10 flex items-center justify-center text-[#F85606] font-black text-lg border border-[#F85606]/5 group-hover:scale-110 transition-transform shadow-sm">
                          {customer.name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <p className="text-sm font-black text-[#212121] uppercase tracking-tight">{customer.name}</p>
                          <p className="text-[10px] text-[#757575] font-bold flex items-center gap-1.5">
                            <Mail size={10} className="text-[#F85606]" /> {customer.email}
                          </p>
                          <p className="text-[10px] text-[#757575] font-bold flex items-center gap-1.5 mt-0.5">
                            <Phone size={10} className="text-[#F85606]" /> {customer.phone}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className="px-3 py-1 bg-orange-50 text-[#F85606] text-[10px] font-black rounded-lg border border-[#F85606]/10">
                        {customer.totalOrders} Orders
                      </span>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <p className="text-sm font-black text-[#212121]">৳{customer.totalSpent.toLocaleString()}</p>
                    </td>
                    <td className="px-8 py-6 text-center">
                      <span className={`px-3 py-1 text-[9px] font-black uppercase rounded-full ${
                        customer.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                      }`}>
                        {customer.status}
                      </span>
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button 
                          onClick={() => toggleStatus(customer)}
                          className={`p-3 rounded-2xl transition-all shadow-sm active:scale-90 ${
                            customer.status === 'active' ? 'bg-gray-50 text-red-400 hover:bg-red-50 hover:text-red-600' : 'bg-green-50 text-green-600 hover:bg-green-100'
                          }`}
                          title={customer.status === 'active' ? 'Block Customer' : 'Unblock Customer'}
                        >
                          <Trash2 size={18} />
                        </button>
                        <button 
                          onClick={() => setSelectedCustomer(customer)}
                          className="p-3 bg-gray-50 text-gray-400 hover:bg-[#F85606]/10 hover:text-[#F85606] rounded-2xl transition-all shadow-sm active:scale-90"
                        >
                          <Eye size={18} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="px-8 py-24 text-center">
                    <Users size={48} className="mx-auto text-gray-200 mb-4" />
                    <p className="text-sm text-[#757575] font-black uppercase tracking-widest italic">No customers found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Customer Detail Modal */}
      {selectedCustomer && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-4xl rounded-[3rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-100 max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="px-10 py-8 border-b border-gray-50 flex items-center justify-between bg-gray-50/50">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 rounded-[1.5rem] bg-[#F85606] flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-orange-100 rotate-3">
                  {selectedCustomer.name.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h2 className="text-2xl font-black text-[#212121] uppercase tracking-tighter leading-none">{selectedCustomer.name}</h2>
                  <p className="text-xs text-[#757575] font-bold mt-1.5 uppercase tracking-widest italic">Customer Profile & Activity</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedCustomer(null)} 
                className="p-3 bg-white border border-gray-100 rounded-2xl text-gray-400 hover:text-red-500 hover:border-red-100 transition-all shadow-sm active:scale-90"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-10 space-y-10">
              
              {/* Quick Info Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#F85606]/5 p-6 rounded-3xl border border-[#F85606]/10 flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#F85606] shadow-sm group-hover:scale-110 transition-transform">
                    <Mail size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-[#757575] uppercase tracking-widest mb-0.5">Email Address</p>
                    <p className="text-sm font-bold text-[#212121] break-all">{selectedCustomer.email}</p>
                  </div>
                </div>
                <div className="bg-[#F85606]/5 p-6 rounded-3xl border border-[#F85606]/10 flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#F85606] shadow-sm group-hover:scale-110 transition-transform">
                    <Phone size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-[#757575] uppercase tracking-widest mb-0.5">Phone Number</p>
                    <p className="text-sm font-bold text-[#212121]">{selectedCustomer.phone}</p>
                  </div>
                </div>
                <div className="bg-[#F85606]/5 p-6 rounded-3xl border border-[#F85606]/10 flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-[#F85606] shadow-sm group-hover:scale-110 transition-transform">
                    <ShoppingBag size={20} />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-[#757575] uppercase tracking-widest mb-0.5">Total Spend</p>
                    <p className="text-sm font-black text-[#F85606]">৳{selectedCustomer.totalSpent.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                {/* Orders History */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                    <Package size={20} className="text-[#F85606]" />
                    <h3 className="text-sm font-black text-[#212121] uppercase tracking-widest">Orders History</h3>
                  </div>
                  <div className="space-y-4">
                    {selectedCustomer.orders && selectedCustomer.orders.length > 0 ? (
                      selectedCustomer.orders.map((order, idx) => (
                        <div key={idx} className="p-4 bg-gray-50/50 rounded-2xl border border-gray-100 hover:border-orange-100 hover:bg-orange-50/30 transition-all flex items-center justify-between group">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-[#757575] shadow-sm group-hover:text-[#F85606] transition-colors">
                              <ShoppingBag size={18} />
                            </div>
                            <div>
                              <p className="text-xs font-black text-[#212121] uppercase tracking-tight">Order #{order.id.slice(-8).toUpperCase()}</p>
                              <p className="text-[9px] text-[#757575] font-bold">{new Date(order.timestamp || 0).toLocaleDateString()}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-black text-[#F85606]">৳{order.totalPrice}</p>
                            <span className={`inline-block px-2 py-0.5 text-[8px] font-black uppercase rounded-full ${
                              order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                              order.status === 'pending' ? 'bg-orange-100 text-[#F85606]' :
                              'bg-blue-100 text-blue-600'
                            }`}>
                              {order.status}
                            </span>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-[#757575] italic font-medium">No order history available.</p>
                    )}
                  </div>
                </div>

                {/* Saved Addresses */}
                <div className="space-y-6">
                  <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
                    <MapPin size={20} className="text-[#F85606]" />
                    <h3 className="text-sm font-black text-[#212121] uppercase tracking-widest">Saved Addresses</h3>
                  </div>
                  <div className="grid grid-cols-1 gap-4">
                    {selectedCustomer.addresses && selectedCustomer.addresses.length > 0 ? (
                      selectedCustomer.addresses.map((addr, idx) => (
                        <div key={idx} className={`p-5 rounded-2xl border shadow-sm relative overflow-hidden group ${addr.isDefault ? 'border-[#F85606] bg-orange-50/10' : 'border-gray-100 bg-gray-50/30 hover:bg-white'}`}>
                          <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-[#F85606] shadow-sm group-hover:scale-110 transition-transform">
                              <MapPin size={18} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between mb-1">
                                <h4 className="text-[10px] font-black text-[#757575] uppercase tracking-widest">{addr.label || "Home"}</h4>
                                {addr.isDefault && <span className="text-[8px] font-black bg-[#F85606] text-white px-2 py-0.5 rounded-full uppercase">Default</span>}
                              </div>
                              <p className="text-xs font-black text-[#212121] mb-1">{addr.name}</p>
                              <p className="text-[11px] text-[#757575] font-medium leading-relaxed">{addr.address}</p>
                              <p className="text-[11px] text-[#757575] font-bold flex items-center gap-1.5 mt-2">
                                <Phone size={10} className="text-[#F85606]" /> {addr.phone}
                              </p>
                            </div>
                          </div>
                        </div>
                      ))
                    ) : (
                      <p className="text-xs text-[#757575] italic font-medium">No saved addresses found.</p>
                    )}
                  </div>
                </div>
              </div>

            </div>

            {/* Modal Footer */}
            <div className="px-10 py-6 border-t border-gray-50 bg-gray-50/30">
              <button 
                onClick={() => setSelectedCustomer(null)}
                className="w-full py-4 bg-[#212121] text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-black transition-all shadow-xl active:scale-95"
              >
                Close Profile
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
