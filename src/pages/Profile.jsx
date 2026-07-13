import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, User, Phone, MapPin, Package, ClipboardCheck, Loader2, Save, ShoppingBag, Clock, Truck, ExternalLink } from 'lucide-react';
import { doc, getDoc, setDoc, collection, query, where, getDocs, updateDoc, orderBy } from 'firebase/firestore';
import { db } from '../firebase';

export default function Profile({ user, onNavigate }) {
  const [profile, setProfile] = useState({
    name: '',
    phone: '',
    address: '',
    city: ''
  });
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('profile'); // 'profile' or 'orders'
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);

  // Sync active tab with URL query parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get('tab') === 'orders') {
      setActiveTab('orders');
    } else {
      setActiveTab('profile');
    }
  }, [window.location.search]);

  // Load User Profile details
  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
      try {
        const docRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const data = docSnap.data();
          setProfile({
            name: data.name || user.displayName || '',
            phone: data.phone || '',
            address: data.address || '',
            city: data.city || ''
          });
        } else {
          setProfile(prev => ({ ...prev, name: user.displayName || '' }));
        }
      } catch (err) {
        console.error("Failed to load user profile:", err);
      } finally {
        setLoadingProfile(false);
      }
    };
    fetchProfile();
  }, [user]);

  // Load User Past Orders
  useEffect(() => {
    if (!user) return;
    const fetchOrders = async () => {
      try {
        const ordersRef = collection(db, 'orders');
        const q = query(ordersRef, where('userId', '==', user.uid));
        const querySnapshot = await getDocs(q);
        const items = [];
        querySnapshot.forEach((doc) => {
          items.push({ id: doc.id, ...doc.data() });
        });
        
        // Sort in-memory to avoid requiring a composite index in Firestore console
        items.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
        
        setOrders(items);
      } catch (err) {
        console.error("Failed to load user orders:", err);
      } finally {
        setLoadingOrders(false);
      }
    };
    fetchOrders();
  }, [user]);

  const handleSaveProfile = async (e) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    setSaveSuccess(false);
    try {
      const docRef = doc(db, 'users', user.uid);
      await setDoc(docRef, profile, { merge: true });
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error(err);
      alert("Failed to save profile. Please check firestore settings.");
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmReceived = async (orderId) => {
    if (!window.confirm("Confirm you have received this order package?")) return;
    try {
      const docRef = doc(db, 'orders', orderId);
      await updateDoc(docRef, { status: 'delivered' });
      
      // Update local state list
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: 'delivered' } : o));
      alert("Status updated! Thank you for confirming.");
    } catch (err) {
      console.error(err);
      alert("Failed to update order status.");
    }
  };

  if (!user) {
    return (
      <div className="min-h-[75vh] bg-theme-bg flex flex-col items-center justify-center text-center px-6">
        <User className="w-12 h-12 text-theme-muted mb-4 stroke-[1.5]" />
        <h3 className="text-sm font-bold uppercase tracking-widest text-theme-text mb-2">Access Denied</h3>
        <p className="text-xs text-theme-muted mb-6 max-w-xs leading-relaxed">
          Please sign in to save your address details and view past order histories.
        </p>
        <button
          onClick={() => onNavigate('/')}
          className="px-8 py-3 bg-theme-text text-theme-bg font-bold uppercase tracking-widest text-xs rounded hover:bg-gold hover:text-black transition-colors cursor-pointer"
        >
          Go Back Home
        </button>
      </div>
    );
  }

  const getStatusColorClass = (status) => {
    switch (status) {
      case 'pending': return 'bg-orange-500/10 text-orange-500 border-orange-500/20';
      case 'processing': return 'bg-blue-500/10 text-blue-500 border-blue-500/20';
      case 'shipped': return 'bg-purple-500/10 text-purple-500 border-purple-500/20';
      case 'delivered': return 'bg-green-500/10 text-green-500 border-green-500/20';
      default: return 'bg-red-500/10 text-red-500 border-red-500/20';
    }
  };

  return (
    <div className="min-h-screen bg-theme-bg py-12 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Back navigation */}
        <button
          onClick={() => onNavigate(-1)}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-theme-muted hover:text-gold transition-colors cursor-pointer mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Shop
        </button>

        <div className="flex justify-between items-center flex-wrap gap-4 mb-8">
          <div>
            <h2 className="font-display text-3xl font-black uppercase text-theme-text tracking-wide">
              MY ACCOUNT
            </h2>
            <p className="text-xs text-theme-muted uppercase tracking-widest mt-1">Manage address details & order tracking</p>
          </div>
        </div>

        {/* Tab switcher navigation bar */}
        <div className="flex gap-4 border-b border-theme-border/60 pb-4 mb-8 select-none">
          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-1 text-xs uppercase tracking-widest font-bold transition-all cursor-pointer border-b-2 ${
              activeTab === 'profile'
                ? 'border-gold text-theme-text font-black'
                : 'border-transparent text-theme-muted hover:text-theme-text'
            }`}
          >
            Profile details
          </button>
          
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-1 text-xs uppercase tracking-widest font-bold transition-all cursor-pointer border-b-2 ${
              activeTab === 'orders'
                ? 'border-gold text-theme-text font-black'
                : 'border-transparent text-theme-muted hover:text-theme-text'
            }`}
          >
            Order History ({orders.length})
          </button>
        </div>

        {/* Dynamic tab contents switcher */}
        <AnimatePresence mode="wait">
          {activeTab === 'profile' ? (
            <motion.div
              key="profile"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
            >
              {loadingProfile ? (
                <div className="flex items-center justify-center p-12 text-theme-muted">
                  <Loader2 className="w-8 h-8 animate-spin text-gold" />
                </div>
              ) : (
                <form onSubmit={handleSaveProfile} className="bg-theme-card border border-theme-border rounded-2xl p-6 md:p-8 space-y-6 text-left shadow-xl max-w-xl">
                  <h3 className="font-display font-bold uppercase text-theme-text text-sm tracking-widest border-b border-theme-border pb-4 mb-4">
                    Saved Shipping Details
                  </h3>

                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-gold" />
                      Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={profile.name}
                      onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Your Name"
                      className="w-full bg-theme-bg/60 border border-theme-border rounded px-4 py-3 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-gold" />
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      value={profile.phone}
                      onChange={(e) => setProfile(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="077XXXXXXXX"
                      className="w-full bg-theme-bg/60 border border-theme-border rounded px-4 py-3 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>

                  {/* Address textarea */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      Saved Address
                    </label>
                    <textarea
                      required
                      rows="3"
                      value={profile.address}
                      onChange={(e) => setProfile(prev => ({ ...prev, address: e.target.value }))}
                      placeholder="No 123, Main Street, suburb"
                      className="w-full bg-theme-bg/60 border border-theme-border rounded px-4 py-3 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors resize-none"
                    />
                  </div>

                  {/* City field */}
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-gold" />
                      City
                    </label>
                    <input
                      type="text"
                      required
                      value={profile.city}
                      onChange={(e) => setProfile(prev => ({ ...prev, city: e.target.value }))}
                      placeholder="Kandy"
                      className="w-full bg-theme-bg/60 border border-theme-border rounded px-4 py-3 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors"
                    />
                  </div>

                  {/* Submit buttons */}
                  <div className="flex gap-4 items-center pt-4">
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-6 py-3.5 bg-theme-text text-theme-bg hover:bg-gold hover:text-black font-bold uppercase tracking-widest text-[10px] rounded cursor-pointer transition-all flex items-center gap-2 shadow-lg disabled:opacity-50"
                    >
                      {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      Save Profile details
                    </button>

                    {saveSuccess && (
                      <span className="text-xs text-gold font-bold animate-pulse">
                        ✓ Profile updated successfully!
                      </span>
                    )}
                  </div>
                </form>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="orders"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 15 }}
              transition={{ duration: 0.3 }}
              className="space-y-6 text-left"
            >
              {loadingOrders ? (
                <div className="flex items-center justify-center p-12 text-theme-muted">
                  <Loader2 className="w-8 h-8 animate-spin text-gold" />
                </div>
              ) : orders.length === 0 ? (
                <div className="py-20 text-center text-theme-muted bg-theme-card border border-theme-border rounded-xl">
                  <ShoppingBag className="w-10 h-10 text-theme-border/60 mx-auto mb-4 stroke-[1.5]" />
                  <p className="text-xs tracking-widest uppercase font-bold text-theme-text mb-1">No orders found</p>
                  <p className="text-[10px]">Your purchased billing invoices history appears here.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="bg-theme-card border border-theme-border rounded-2xl p-6 shadow-xl relative overflow-hidden"
                    >
                      {/* Top bar info */}
                      <div className="flex justify-between items-start gap-4 flex-wrap pb-4 border-b border-theme-border/60 mb-4">
                        <div>
                          <span className="text-[9px] font-mono text-theme-muted uppercase tracking-widest block">Order Ref ID</span>
                          <span className="text-xs font-bold text-theme-text font-mono">{order.id}</span>
                        </div>

                        <div className="flex gap-3 items-center">
                          {/* Receipt confirmation button */}
                          {(order.status === 'shipped' || order.status === 'processing') && (
                            <button
                              onClick={() => handleConfirmReceived(order.id)}
                              className="px-3.5 py-1.5 border border-gold hover:bg-gold hover:text-black font-extrabold uppercase tracking-widest text-[9px] rounded transition-all cursor-pointer"
                            >
                              Confirm Received
                            </button>
                          )}
                          
                          <span className={`inline-block px-3 py-1 text-[9px] uppercase tracking-widest font-black border rounded-full ${getStatusColorClass(order.status)}`}>
                            {order.status}
                          </span>
                        </div>
                      </div>

                      {/* Courier & Tracking Details for Customer */}
                      {order.trackingId && (
                        <div className="mb-4 bg-gold/5 border border-gold/25 rounded-xl p-4 space-y-2.5 text-left">
                          <div className="flex items-center gap-2 text-gold">
                            <Truck className="w-4 h-4 shrink-0" />
                            <span className="text-[10px] font-black uppercase tracking-wider">Your Order Has Shipped!</span>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-1">
                            <div>
                              <span className="text-[8px] text-theme-muted uppercase tracking-widest block font-bold">Courier Service</span>
                              <span className="font-bold text-theme-text uppercase tracking-wider text-[11px]">{order.courierName || 'Standard Delivery'}</span>
                            </div>
                            <div>
                              <span className="text-[8px] text-theme-muted uppercase tracking-widest block font-bold">Tracking Code</span>
                              <span className="font-mono font-bold text-theme-text text-[11px]">{order.trackingId}</span>
                            </div>
                          </div>
                          
                          {order.trackingUrl && (
                            <div className="pt-2.5 border-t border-theme-border/40 flex justify-start">
                              <a
                                href={order.trackingUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest text-gold hover:underline"
                              >
                                Track Package live
                                <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" />
                              </a>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Items details nested list */}
                      <div className="divide-y divide-theme-border/45 mb-4">
                        {order.items?.map((item, idx) => (
                          <div key={idx} className="py-3 flex gap-4 items-center">
                            <img
                              src={item.image}
                              alt=""
                              className="w-10 h-12 object-cover rounded bg-neutral-950 border border-theme-border shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <span className="text-xs font-bold text-theme-text uppercase tracking-wider block truncate">{item.name}</span>
                              <span className="text-[9px] text-theme-muted uppercase tracking-widest block mt-0.5">
                                Size: {item.size} | Color: {item.color} | Qty: {item.quantity}
                              </span>
                            </div>
                            <span className="text-xs font-bold text-theme-text font-mono">
                              Rs. {(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        ))}
                      </div>

                      {/* Total calculation row */}
                      <div className="flex justify-between items-center border-t border-theme-border/30 pt-4 bg-black/15 p-3 rounded-lg border border-theme-border/60">
                        <span className="text-[9px] font-bold text-theme-muted uppercase tracking-widest">Total Invoice cost (COD)</span>
                        <span className="text-sm font-black text-gold font-mono">Rs. {order.total?.toLocaleString()}</span>
                      </div>

                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
