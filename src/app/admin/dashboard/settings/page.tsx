"use client";

import React, { useState, useEffect } from "react";
import { ref, onValue, update } from "firebase/database";
import { rtdb } from "@/lib/firebase";
import { Save, Loader2, MapPin, Phone, Mail, Globe, Share2 } from "lucide-react";

export default function SettingsManagement() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [settings, setSettings] = useState({
    storeName: "Jononi Mart",
    address: "রানীরন্দর, চিরিরবন্দর, দিনাজপুর।",
    phone: "+8801310358004",
    email: "support@jononimart.store",
    whatsapp: "+8801310358004",
    facebook: "https://facebook.com/jononimart",
    instagram: "https://instagram.com/jononimart"
  });

  useEffect(() => {
    const settingsRef = ref(rtdb, 'settings');
    const unsubscribe = onValue(settingsRef, (snapshot) => {
      if (snapshot.exists()) {
        setSettings(snapshot.val());
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await update(ref(rtdb, 'settings'), settings);
      alert("Settings saved successfully!");
    } catch (error) {
      console.error("Error saving settings:", error);
      alert("Failed to save settings.");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-10 h-10 animate-spin text-[#F85606]" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-black text-[#212121] uppercase tracking-tight">Store Settings</h1>
        <p className="text-[#757575] text-sm mt-1">Control your contact information and social links.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
        {/* Contact Info */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h3 className="text-lg font-black text-[#212121] uppercase tracking-tighter mb-6 flex items-center gap-2">
            <Phone size={20} className="text-[#F85606]" />
            Contact Information
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Store Phone</label>
              <input 
                type="text" 
                value={settings.phone}
                onChange={(e) => setSettings({...settings, phone: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
              />
            </div>
            <div className="space-y-4">
              <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">WhatsApp Number</label>
              <input 
                type="text" 
                value={settings.whatsapp}
                onChange={(e) => setSettings({...settings, whatsapp: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
              />
            </div>
            <div className="space-y-4 md:col-span-2">
              <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Store Email</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="email" 
                  value={settings.email}
                  onChange={(e) => setSettings({...settings, email: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                />
              </div>
            </div>
            <div className="space-y-4 md:col-span-2">
              <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Store Address</label>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  value={settings.address}
                  onChange={(e) => setSettings({...settings, address: e.target.value})}
                  className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Social Links */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8">
          <h3 className="text-lg font-black text-[#212121] uppercase tracking-tighter mb-6 flex items-center gap-2">
            <Share2 size={20} className="text-[#F85606]" />
            Social Media Links
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Facebook Link</label>
              <input 
                type="text" 
                value={settings.facebook}
                onChange={(e) => setSettings({...settings, facebook: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                placeholder="https://facebook.com/..."
              />
            </div>
            <div className="space-y-4">
              <label className="block text-[11px] font-black text-[#212121] uppercase tracking-widest">Instagram Link</label>
              <input 
                type="text" 
                value={settings.instagram}
                onChange={(e) => setSettings({...settings, instagram: e.target.value})}
                className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-[#F85606] transition-all text-sm"
                placeholder="https://instagram.com/..."
              />
            </div>
          </div>
        </div>

        <button 
          type="submit"
          disabled={saving}
          className="w-full sm:w-auto bg-[#F85606] text-white px-10 py-4 rounded-xl font-black uppercase tracking-widest text-sm hover:bg-[#E04D05] transition-all shadow-xl active:scale-95 flex items-center justify-center gap-3 disabled:opacity-70"
        >
          {saving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save size={20} />}
          Save All Settings
        </button>
      </form>
    </div>
  );
}
