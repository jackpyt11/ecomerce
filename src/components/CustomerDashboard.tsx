"use client";

import React, { useState, useEffect } from "react";
import { 
  ShoppingBag, 
  Heart, 
  MapPin, 
  Headphones, 
  Package, 
  ChevronRight, 
  User as UserIcon,
  LogOut,
  Edit2,
  X,
  Save,
  Loader2,
  Lock,
  Star,
  Tag,
  MessageSquare,
  LayoutDashboard,
  Home as HomeIcon,
  Phone as PhoneIcon,
  Bell
} from "lucide-react";
import Link from "next/link";
import { ref, onValue, set, update, push, remove } from "firebase/database";
import { rtdb } from "@/lib/firebase";

interface Order {
  id: string;
  date: string;
  amount: number;
  status: "pending" | "delivered" | "shipped" | "processing" | "cancelled";
  timestamp?: number;
  totalPrice?: number;
  items?: unknown[];
}

interface Address {
  id: string;
  label: string; // Home, Office, etc.
  name: string;
  phone: string;
  address: string;
  isDefault: boolean;
}

interface ProfileData {
  name: string;
  phone: string;
  email?: string;
}

interface CustomerDashboardProps {
  user: { uid: string; email?: string | null; displayName?: string | null } | null;
  logout: () => void;
}

const CustomerDashboard: React.FC<CustomerDashboardProps> = ({ user, logout }) => {
  const [activeTab, setActiveTab] = useState("overview");
  const [orders, setOrders] = useState<Order[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [loading, setLoading] = useState(true);
  const [isProfileModalOpen, setIsProfileModalOpen] = useState(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  
  const [profileData, setProfileData] = useState<ProfileData>({
    name: "",
    phone: "",
  });

  const [addressForm, setAddressForm] = useState<Omit<Address, "id">>({
    label: "Home",
    name: "",
    phone: "",
    address: "",
    isDefault: false
  });

  const [saving, setSaving] = useState(false);

  // Fetch Data
  useEffect(() => {
    if (user?.uid) {
      // Fetch Orders
      const ordersRef = ref(rtdb, `users/${user.uid}/orders`);
      const ordersUnsubscribe = onValue(ordersRef, (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          const orderList = Object.keys(data).map(key => ({
            id: key,
            ...data[key],
            date: data[key].date || new Date(data[key].timestamp).toLocaleDateString(),
            amount: data[key].amount || data[key].totalPrice,
          })).sort((a, b) => (b.timestamp || 0) - (a.timestamp || 0));
          setOrders(orderList);
        }
        setLoading(false);
      });

      // Fetch Profile
      const profileRef = ref(rtdb, `users/${user.uid}/profile`);
      const profileUnsubscribe = onValue(profileRef, (snapshot) => {
        if (snapshot.exists()) {
          setProfileData(snapshot.val());
        } else {
          setProfileData({
            name: user.displayName || user.email?.split('@')[0] || "",
            phone: "",
          });
        }
      });

      // Fetch Addresses
      const addressesRef = ref(rtdb, `users/${user.uid}/addresses`);
      const addressesUnsubscribe = onValue(addressesRef, (snapshot) => {
        if (snapshot.exists()) {
          const data = snapshot.val();
          const addressList = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
          }));
          setAddresses(addressList);
        }
      });

      return () => {
        ordersUnsubscribe();
        profileUnsubscribe();
        addressesUnsubscribe();
      };
    }
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.uid) return;
    setSaving(true);
    try {
      await update(ref(rtdb, `users/${user.uid}/profile`), profileData);
      setIsProfileModalOpen(false);
    } catch (error) {
      alert("তথ্য সেভ করতে সমস্যা হয়েছে।");
    } finally {
      setSaving(false);
    }
  };

  const handleSaveAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.uid) return;
    setSaving(true);
    try {
      if (editingAddress) {
        await update(ref(rtdb, `users/${user.uid}/addresses/${editingAddress.id}`), addressForm);
      } else {
        const newAddressRef = push(ref(rtdb, `users/${user.uid}/addresses`));
        await set(newAddressRef, addressForm);
      }
      setIsAddressModalOpen(false);
      setEditingAddress(null);
      setAddressForm({ label: "Home", name: "", phone: "", address: "", isDefault: false });
    } catch (error) {
      alert("ঠিকানা সেভ করতে সমস্যা হয়েছে।");
    } finally {
      setSaving(false);
    }
  };

  const deleteAddress = async (id: string) => {
    if (!user?.uid) return;
    if (confirm("আপনি কি এই ঠিকানাটি মুছে ফেলতে চান?")) {
      await remove(ref(rtdb, `users/${user.uid}/addresses/${id}`));
    }
  };

  const stats = [
    { label: "My Orders", icon: ShoppingBag, value: orders.length, tab: "orders" },
    { label: "Wishlist", icon: Heart, value: "0", tab: "wishlist" },
    { label: "Address", icon: MapPin, value: addresses.length, tab: "addresses" },
    { label: "Support", icon: Headphones, value: "24/7", tab: "support" },
  ];

  const menuItems = [
    { id: "overview", label: "Overview", icon: LayoutDashboard },
    { id: "orders", label: "My Orders", icon: Package },
    { id: "wishlist", label: "Wishlist", icon: Heart },
    { id: "track", label: "Track Order", icon: MapPin },
    { id: "support", label: "Support", icon: Headphones },
    { id: "addresses", label: "Manage Addresses", icon: HomeIcon },
    { id: "reviews", label: "Reviews & Ratings", icon: Star },
    { id: "coupons", label: "Offers & Coupons", icon: Tag },
    { id: "security", label: "Security", icon: Lock },
  ];

  return (
    <div className="bg-[#F8F9FA] min-h-screen">
      <div className="max-w-7xl mx-auto p-4 md:p-8">
        
        {/* Profile Header Card */}
        <div className="bg-white rounded-3xl p-6 md:p-10 border border-gray-100 shadow-sm mb-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="relative w-28 h-28 md:w-36 md:h-36 rounded-full overflow-hidden border-4 border-orange-50 bg-gray-50 flex items-center justify-center text-[#F85606] shadow-inner">
              <UserIcon size={56} strokeWidth={1} />
            </div>
            <div className="text-center md:text-left space-y-2">
              <h1 className="text-3xl md:text-4xl font-black text-[#212121] tracking-tighter uppercase">
                {profileData.name || "Customer"}
              </h1>
              <div className="flex flex-col gap-1">
                <p className="text-[#757575] font-medium flex items-center justify-center md:justify-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                  {user?.email}
                </p>
                {profileData.phone && (
                  <p className="text-[#757575] font-medium flex items-center justify-center md:justify-start gap-2">
                    <PhoneIcon size={14} className="text-[#F85606]" />
                    {profileData.phone}
                  </p>
                )}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            <button 
              onClick={() => setIsProfileModalOpen(true)}
              className="flex items-center gap-2 px-8 py-3 rounded-xl border-2 border-[#F85606] text-[#F85606] text-xs font-black uppercase tracking-widest hover:bg-orange-50 transition-all active:scale-95"
            >
              <Edit2 size={16} />
              Edit Profile
            </button>
            <button 
              onClick={logout}
              className="flex items-center gap-2 px-8 py-3 rounded-xl bg-red-50 text-red-600 text-xs font-black uppercase tracking-widest hover:bg-red-100 transition-all active:scale-95"
            >
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Sidebar Menu */}
          <div className="lg:col-span-3 space-y-4">
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden p-4">
              <p className="text-[10px] font-black text-[#757575] uppercase tracking-[0.2em] mb-4 px-4">Menu</p>
              <nav className="space-y-1">
                {menuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-4 px-5 py-4 rounded-2xl text-sm font-bold transition-all ${
                      activeTab === item.id 
                        ? "bg-orange-50 text-[#F85606]" 
                        : "text-[#757575] hover:bg-gray-50 hover:text-[#212121]"
                    }`}
                  >
                    <item.icon size={20} strokeWidth={activeTab === item.id ? 2.5 : 2} />
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>

            {/* Support Shortcut */}
            <div className="bg-gradient-to-br from-[#F85606] to-[#E04D05] rounded-3xl p-6 text-white shadow-lg shadow-orange-200">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center mb-4 backdrop-blur-md">
                <Headphones size={24} />
              </div>
              <h3 className="font-black uppercase tracking-tighter text-lg mb-1">Need Help?</h3>
              <p className="text-white/80 text-xs mb-6 font-medium">যেকোনো প্রয়োজনে আমাদের সাথে যোগাযোগ করুন।</p>
              
              <div className="space-y-3">
                <Link 
                  href="tel:01310358004"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-white text-[#F85606] rounded-xl text-center text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 transition-colors"
                >
                  <PhoneIcon size={14} />
                  Call Us
                </Link>
                <Link 
                  href="https://wa.me/8801310358004"
                  target="_blank"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#25D366] text-white rounded-xl text-center text-[10px] font-black uppercase tracking-widest hover:bg-[#20bd5c] transition-colors"
                >
                  <MessageSquare size={14} />
                  WhatsApp
                </Link>
                <Link 
                  href="https://m.me/jononimart"
                  target="_blank"
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#0084FF] text-white rounded-xl text-center text-[10px] font-black uppercase tracking-widest hover:bg-[#0073e6] transition-colors"
                >
                  <Bell size={14} />
                  Messenger
                </Link>
              </div>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-9 space-y-8">
            
            {activeTab === "overview" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Stats Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                  {stats.map((stat) => (
                    <button 
                      key={stat.label} 
                      onClick={() => setActiveTab(stat.tab)}
                      className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col items-center text-center group hover:shadow-md transition-all border-b-4 border-b-transparent hover:border-b-[#F85606]"
                    >
                      <div className="p-4 rounded-2xl bg-orange-50 mb-4 text-[#F85606] group-hover:scale-110 transition-transform">
                        <stat.icon size={28} strokeWidth={1.5} />
                      </div>
                      <p className="text-[10px] font-black text-[#757575] uppercase tracking-[0.2em] mb-1">{stat.label}</p>
                      <p className="text-3xl font-black text-[#212121] tracking-tighter">{stat.value}</p>
                    </button>
                  ))}
                </div>

                {/* Recent Orders Overview */}
                <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
                  <div className="p-6 md:p-8 border-b border-gray-50 flex items-center justify-between">
                    <h2 className="text-lg font-black text-[#212121] uppercase tracking-tighter flex items-center gap-3">
                      <Package size={24} className="text-[#F85606]" />
                      Recent Orders
                    </h2>
                    <button 
                      onClick={() => setActiveTab("orders")}
                      className="text-xs font-black text-[#F85606] uppercase tracking-widest hover:underline"
                    >
                      View All
                    </button>
                  </div>
                  <div className="p-6 md:p-8">
                    {orders.length > 0 ? (
                      <div className="space-y-4">
                        {orders.slice(0, 3).map((order) => (
                          <div key={order.id} className="group p-4 rounded-2xl border border-gray-100 hover:border-orange-100 hover:bg-orange-50/30 transition-all flex flex-col md:flex-row items-center gap-4">
                            <div className="w-12 h-12 rounded-xl bg-gray-50 flex items-center justify-center text-[#757575] group-hover:bg-white group-hover:text-[#F85606] transition-colors">
                              <ShoppingBag size={20} />
                            </div>
                            <div className="flex-grow text-center md:text-left">
                              <p className="text-xs font-black text-[#212121] uppercase">Order #{order.id.slice(-8).toUpperCase()}</p>
                              <p className="text-[10px] text-[#757575] font-bold">{order.date}</p>
                            </div>
                            <div className="text-center md:text-right">
                              <p className="text-sm font-black text-[#F85606]">৳{order.amount}</p>
                              <span className={`inline-block px-3 py-1 text-[9px] font-black uppercase rounded-full ${
                                order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                                order.status === 'pending' ? 'bg-orange-100 text-[#F85606]' :
                                'bg-blue-100 text-blue-700'
                              }`}>
                                {order.status}
                              </span>
                            </div>
                            <Link 
                              href={`/dashboard/order/${order.id}`}
                              className="p-2 rounded-full hover:bg-white text-gray-400 hover:text-[#F85606] transition-all"
                            >
                              <ChevronRight size={20} />
                            </Link>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-12">
                        <p className="text-sm text-[#757575] font-medium italic mb-6">You haven&apos;t placed any orders yet.</p>
                        <Link href="/shop" className="inline-block px-8 py-3 bg-[#F85606] text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-orange-100">Start Shopping</Link>
                      </div>
                    )}
                  </div>
                </div>

                {/* Quick Shopping Links */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { label: "Best Sellers", desc: "সবচেয়ে বেশি বিক্রি হওয়া", icon: Star, color: "text-amber-500", bg: "bg-amber-50", href: "/shop?filter=best-seller" },
                    { label: "New Arrivals", desc: "নতুন আসা কালেকশন", icon: ShoppingBag, color: "text-blue-500", bg: "bg-blue-50", href: "/shop?filter=new-arrivals" },
                    { label: "Flash Sale", desc: "সেরা ডিসকাউন্ট অফার", icon: Tag, color: "text-red-500", bg: "bg-red-50", href: "/shop?filter=flash-sale" },
                  ].map((item) => (
                    <Link 
                      key={item.label} 
                      href={item.href}
                      className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4 group hover:shadow-md transition-all hover:border-[#F85606]/30"
                    >
                      <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                        <item.icon size={24} />
                      </div>
                      <div>
                        <h4 className="text-xs font-black text-[#212121] uppercase tracking-widest">{item.label}</h4>
                        <p className="text-[10px] text-[#757575] font-bold">{item.desc}</p>
                      </div>
                    </Link>
                  ))}
                </div>

                {/* Coupons / Offers Banner */}
                <div className="bg-orange-50 border-2 border-dashed border-orange-200 rounded-3xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-[#F85606] shadow-sm">
                      <Tag size={32} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-[#212121] uppercase tracking-tighter">Exclusive Offer!</h3>
                      <p className="text-sm text-orange-800 font-medium">Use code <span className="font-black px-2 py-0.5 bg-white rounded-md border border-orange-200">JONONI10</span> for 10% off on your next purchase.</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setActiveTab("coupons")}
                    className="px-8 py-3 bg-[#212121] text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition-all"
                  >
                    View Coupons
                  </button>
                </div>
              </div>
            )}

            {activeTab === "orders" && (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-8 border-b border-gray-50 flex items-center justify-between">
                  <h2 className="text-xl font-black text-[#212121] uppercase tracking-tighter">My Orders</h2>
                  <div className="flex gap-2">
                    {["All", "Pending", "Delivered"].map(f => (
                      <button key={f} className="px-4 py-1.5 rounded-full border border-gray-100 text-[10px] font-black uppercase tracking-widest hover:bg-gray-50 text-[#757575]">{f}</button>
                    ))}
                  </div>
                </div>
                <div className="p-8">
                  {orders.length > 0 ? (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div key={order.id} className="p-6 rounded-2xl border border-gray-100 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-orange-100 transition-all">
                          <div className="flex items-center gap-6">
                            <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-[#757575]">
                              <ShoppingBag size={24} />
                            </div>
                            <div>
                              <p className="text-sm font-black text-[#212121] uppercase tracking-tight">Order #{order.id.slice(-8).toUpperCase()}</p>
                              <p className="text-xs text-[#757575] font-bold">Placed on {order.date}</p>
                              <p className="text-xs font-black text-[#F85606] mt-1">৳{order.amount}</p>
                            </div>
                          </div>
                          <div className="flex flex-col items-center md:items-end gap-3">
                            <span className={`px-4 py-1.5 text-[10px] font-black uppercase rounded-full ${
                              order.status === 'delivered' ? 'bg-green-100 text-green-700' :
                              order.status === 'pending' ? 'bg-orange-100 text-[#F85606]' :
                              order.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                              'bg-blue-100 text-blue-600'
                            }`}>
                              {order.status}
                            </span>
                            <Link 
                              href={`/dashboard/order/${order.id}`}
                              className="text-xs font-black text-[#212121] uppercase tracking-widest hover:text-[#F85606] flex items-center gap-1"
                            >
                              Order Details
                              <ChevronRight size={14} />
                            </Link>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-20">
                      <Package size={48} className="mx-auto text-gray-200 mb-4" />
                      <p className="text-[#757575] font-medium">No orders found.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "addresses" && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="flex items-center justify-between">
                  <h2 className="text-xl font-black text-[#212121] uppercase tracking-tighter">Manage Addresses</h2>
                  <button 
                    onClick={() => {
                      setEditingAddress(null);
                      setAddressForm({ label: "Home", name: "", phone: "", address: "", isDefault: false });
                      setIsAddressModalOpen(true);
                    }}
                    className="px-6 py-2.5 bg-[#F85606] text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-[#E04D05] transition-all shadow-lg shadow-orange-100"
                  >
                    Add New Address
                  </button>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {addresses.map((addr) => (
                    <div key={addr.id} className={`bg-white p-8 rounded-3xl border shadow-sm relative group transition-all ${addr.isDefault ? 'border-[#F85606] bg-orange-50/10' : 'border-gray-100 hover:border-orange-200'}`}>
                      {addr.isDefault && (
                        <span className="absolute top-4 right-4 bg-[#F85606] text-white text-[8px] font-black uppercase px-3 py-1 rounded-full">Default</span>
                      )}
                      <div className="flex items-start gap-4 mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-[#F85606] group-hover:bg-white shadow-sm transition-colors">
                          <HomeIcon size={20} />
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-[#757575] uppercase tracking-[0.2em] mb-1">{addr.label}</h4>
                          <p className="text-lg font-black text-[#212121] tracking-tight">{addr.name}</p>
                        </div>
                      </div>
                      <div className="space-y-3 mb-8">
                        <p className="text-sm text-[#757575] font-medium leading-relaxed flex items-start gap-2">
                          <MapPin size={16} className="text-[#F85606] shrink-0 mt-0.5" />
                          {addr.address}
                        </p>
                        <p className="text-sm text-[#757575] font-medium flex items-center gap-2">
                          <PhoneIcon size={16} className="text-[#F85606]" />
                          {addr.phone}
                        </p>
                      </div>
                      <div className="flex gap-4 border-t border-gray-50 pt-6">
                        <button 
                          onClick={() => {
                            setEditingAddress(addr);
                            setAddressForm(addr);
                            setIsAddressModalOpen(true);
                          }}
                          className="text-[10px] font-black text-[#212121] uppercase tracking-widest hover:text-[#F85606] transition-colors"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => deleteAddress(addr.id)}
                          className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:underline transition-colors"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ))}
                  {addresses.length === 0 && (
                    <div className="col-span-full bg-white p-12 rounded-3xl border border-dashed border-gray-200 text-center">
                      <MapPin size={48} className="mx-auto text-gray-200 mb-4" />
                      <p className="text-[#757575] font-medium">No saved addresses found.</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-8 border-b border-gray-50">
                  <h2 className="text-xl font-black text-[#212121] uppercase tracking-tighter">Reviews & Ratings</h2>
                </div>
                <div className="p-12 text-center">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-yellow-400">
                    <Star size={40} fill="currentColor" />
                  </div>
                  <h3 className="text-lg font-black text-[#212121] uppercase tracking-tight mb-2">No Reviews Yet</h3>
                  <p className="text-[#757575] text-sm max-w-xs mx-auto leading-relaxed">You haven&apos;t reviewed any products yet. Share your feedback on the products you&apos;ve purchased!</p>
                  <Link href="/dashboard" className="inline-block mt-8 px-8 py-3 bg-[#F85606] text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-[#E04D05] transition-all">Go to Orders</Link>
                </div>
              </div>
            )}

            {activeTab === "coupons" && (
              <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-xl font-black text-[#212121] uppercase tracking-tighter">My Coupons & Offers</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[
                    { code: "JONONI10", discount: "10% OFF", desc: "For all premium products", valid: "31 Dec 2026" },
                    { code: "WELCOME50", discount: "৳50 OFF", desc: "First order special", valid: "Always" }
                  ].map((coupon) => (
                    <div key={coupon.code} className="bg-white p-8 rounded-3xl border-2 border-dashed border-orange-200 flex items-center justify-between relative overflow-hidden group hover:border-[#F85606] transition-all">
                      <div className="absolute top-0 right-0 w-24 h-24 bg-orange-50 -mr-12 -mt-12 rounded-full group-hover:bg-orange-100 transition-colors"></div>
                      <div className="relative z-10">
                        <span className="text-[10px] font-black text-[#F85606] uppercase tracking-[0.2em] mb-2 block">Exclusive Coupon</span>
                        <h4 className="text-2xl font-black text-[#212121] tracking-tighter mb-1">{coupon.discount}</h4>
                        <p className="text-xs text-[#757575] font-bold mb-4">{coupon.desc}</p>
                        <div className="flex items-center gap-2">
                          <code className="px-4 py-2 bg-gray-50 rounded-xl border border-gray-100 text-[#212121] font-black text-sm select-all">{coupon.code}</code>
                          <button className="p-2 text-[#F85606] hover:bg-orange-50 rounded-lg transition-colors"><Save size={18} /></button>
                        </div>
                      </div>
                      <div className="text-right relative z-10">
                        <p className="text-[8px] font-black text-[#757575] uppercase tracking-widest">Valid Until</p>
                        <p className="text-[10px] font-black text-[#212121]">{coupon.valid}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "security" && (
              <div className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="p-8 border-b border-gray-50 flex items-center gap-3">
                  <Lock size={24} className="text-[#F85606]" />
                  <h2 className="text-xl font-black text-[#212121] uppercase tracking-tighter">Security Settings</h2>
                </div>
                <div className="p-8 max-w-md">
                  <form className="space-y-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest ml-1">Current Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-5 py-4 rounded-2xl border border-gray-100 focus:border-[#F85606] outline-none text-sm transition-all bg-gray-50/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest ml-1">New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-5 py-4 rounded-2xl border border-gray-100 focus:border-[#F85606] outline-none text-sm transition-all bg-gray-50/50" />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest ml-1">Confirm New Password</label>
                      <input type="password" placeholder="••••••••" className="w-full px-5 py-4 rounded-2xl border border-gray-100 focus:border-[#F85606] outline-none text-sm transition-all bg-gray-50/50" />
                    </div>
                    <button className="w-full py-4 bg-[#212121] text-white rounded-2xl font-black uppercase tracking-widest text-[10px] hover:bg-black transition-all shadow-lg active:scale-95">Update Password</button>
                  </form>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isProfileModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-100 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
              <h2 className="text-xl font-black text-[#212121] uppercase tracking-tighter">Edit Profile</h2>
              <button 
                onClick={() => setIsProfileModalOpen(false)}
                className="p-2 hover:bg-gray-200 rounded-xl text-gray-400 hover:text-gray-600 transition-all"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSaveProfile} className="p-6 md:p-8 space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#757575] uppercase tracking-[0.2em] ml-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={profileData.name}
                  onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                  placeholder="আপনার পূর্ণ নাম"
                  className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-[#F85606] outline-none text-sm font-bold transition-all bg-gray-50/30 focus:bg-white"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#757575] uppercase tracking-[0.2em] ml-2">Phone Number</label>
                <input 
                  type="tel" 
                  required
                  value={profileData.phone}
                  onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-[#F85606] outline-none text-sm font-bold transition-all bg-gray-50/30 focus:bg-white"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button 
                  type="button"
                  onClick={() => setIsProfileModalOpen(false)}
                  className="flex-1 py-3.5 rounded-xl bg-gray-100 text-[#212121] text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3.5 rounded-xl bg-[#F85606] text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#E04D05] transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-orange-100"
                >
                  {saving ? <Loader2 size={16} className="animate-spin" /> : <>Save Changes</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Address Modal */}
      {isAddressModalOpen && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300 border border-gray-100 max-h-[90vh] overflow-y-auto">
            <div className="px-6 py-5 border-b border-gray-50 flex items-center justify-between bg-gray-50/30">
              <h2 className="text-xl font-black text-[#212121] uppercase tracking-tighter">
                {editingAddress ? "Edit Address" : "Add New Address"}
              </h2>
              <button 
                onClick={() => setIsAddressModalOpen(false)}
                className="p-2 hover:bg-gray-200 rounded-xl text-gray-400 hover:text-gray-600 transition-all"
              >
                <X size={20} />
              </button>
            </div>
            
            <form onSubmit={handleSaveAddress} className="p-6 md:p-8 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest ml-2">Label</label>
                  <select 
                    value={addressForm.label}
                    onChange={(e) => setAddressForm({...addressForm, label: e.target.value})}
                    className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-[#F85606] outline-none text-sm font-bold bg-gray-50/30"
                  >
                    <option value="Home">Home</option>
                    <option value="Office">Office</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
                <div className="space-y-2 text-right flex flex-col items-end justify-center">
                  <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest mr-2 mb-1">Set Default</label>
                  <input 
                    type="checkbox"
                    checked={addressForm.isDefault}
                    onChange={(e) => setAddressForm({...addressForm, isDefault: e.target.checked})}
                    className="w-5 h-5 accent-[#F85606] cursor-pointer"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest ml-2">Full Name</label>
                <input 
                  type="text" required
                  value={addressForm.name}
                  onChange={(e) => setAddressForm({...addressForm, name: e.target.value})}
                  placeholder="Recipient Name"
                  className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-[#F85606] outline-none text-sm font-bold bg-gray-50/30"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest ml-2">Phone Number</label>
                <input 
                  type="tel" required
                  value={addressForm.phone}
                  onChange={(e) => setAddressForm({...addressForm, phone: e.target.value})}
                  placeholder="01XXXXXXXXX"
                  className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-[#F85606] outline-none text-sm font-bold bg-gray-50/30"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-[#757575] uppercase tracking-widest ml-2">Detailed Address</label>
                <textarea 
                  required
                  value={addressForm.address}
                  onChange={(e) => setAddressForm({...addressForm, address: e.target.value})}
                  placeholder="House No, Road No, Area, City"
                  rows={2}
                  className="w-full px-5 py-3.5 rounded-xl border border-gray-200 focus:border-[#F85606] outline-none text-sm font-bold bg-gray-50/30 resize-none"
                />
              </div>

              <div className="flex gap-4 pt-2">
                <button 
                  type="button"
                  onClick={() => setIsAddressModalOpen(false)}
                  className="flex-1 py-3.5 rounded-xl bg-gray-100 text-[#212121] text-[10px] font-black uppercase tracking-widest hover:bg-gray-200 transition-all"
                >
                  Cancel
                </button>
                <button 
                  type="submit"
                  disabled={saving}
                  className="flex-1 py-3.5 rounded-xl bg-[#F85606] text-white text-[10px] font-black uppercase tracking-widest hover:bg-[#E04D05] transition-all flex items-center justify-center gap-2 disabled:opacity-50 shadow-lg shadow-orange-100"
                >
                  {saving ? <Loader2 size={16} className="animate-spin" /> : <>Save Address</>}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default CustomerDashboard;
