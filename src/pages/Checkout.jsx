import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CreditCard, ShieldCheck, MapPin, Phone, User, ShoppingBag, CheckCircle } from 'lucide-react';
import { collection, addDoc, getDoc, doc, serverTimestamp, runTransaction } from 'firebase/firestore';
import { db } from '../firebase';

export default function Checkout({ cartItems, onClearCart, onNavigate, user }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    city: '',
    note: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');

  // Autofill form if user has profile in Firestore
  useEffect(() => {
    if (!user) return;
    const fetchUserProfile = async () => {
      try {
        const userDocRef = doc(db, 'users', user.uid);
        const docSnap = await getDoc(userDocRef);
        if (docSnap.exists()) {
          const profile = docSnap.data();
          setFormData((prev) => ({
            ...prev,
            name: profile.name || user.displayName || '',
            phone: profile.phone || '',
            address: profile.address || '',
            city: profile.city || ''
          }));
        } else if (user.displayName) {
          setFormData((prev) => ({ ...prev, name: user.displayName }));
        }
      } catch (err) {
        console.error("Error reading user profile on checkout:", err);
      }
    };
    fetchUserProfile();
  }, [user]);

  const cartTotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = cartTotal > 5000 ? 0 : 350;
  const finalTotal = cartTotal + deliveryFee;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setIsSubmitting(true);

    try {
      // Structure the order data
      const orderData = {
        userId: user ? user.uid : null, // Link order to user account
        status: 'pending',
        customer: {
          name: formData.name,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          note: formData.note
        },
        items: cartItems.map((item) => ({
          productId: item.productId,
          productDocId: item.productDocId || null,
          name: item.name,
          price: item.price,
          image: item.image,
          size: item.size,
          color: item.color,
          quantity: item.quantity
        })),
        total: finalTotal,
        createdAt: serverTimestamp()
      };

      // Add to Firestore orders collection
      const docRef = await addDoc(collection(db, 'orders'), orderData);
      
      // Deduct stock for ordered items
      console.group('📦 Stock Deduction');
      for (const item of cartItems) {
        console.log('Cart item:', item);
        if (item.productDocId && item.size) {
          const productRef = doc(db, 'products', item.productDocId);
          const stockKey = item.color ? `${item.color}-${item.size}` : item.size;
          console.log('Deducting stock:', { productDocId: item.productDocId, stockKey, quantity: item.quantity });
          try {
            await runTransaction(db, async (transaction) => {
              const sfDoc = await transaction.get(productRef);
              if (!sfDoc.exists()) {
                console.warn('Product doc not found:', item.productDocId);
                return;
              }
              const currentStock = sfDoc.data().stock || {};
              console.log('Current stock object:', currentStock);
              const currentSizeStock = currentStock[stockKey] ?? 10;
              const newSizeStock = Math.max(0, currentSizeStock - item.quantity);
              console.log(`Stock: ${currentSizeStock} → ${newSizeStock} for key "${stockKey}"`);
              transaction.update(productRef, {
                [`stock.${stockKey}`]: newSizeStock
              });
            });
            console.log('✅ Stock updated for', stockKey);
          } catch (stockError) {
            console.error('❌ Stock update FAILED:', stockError.code, stockError.message);
          }
        } else {
          console.warn('Skipped item (missing productDocId or size):', item);
        }
      }
      console.groupEnd();
      
      setPlacedOrderId(docRef.id);
      setOrderPlaced(true);
      onClearCart(); // Clear the shopping bag
    } catch (error) {
      console.error("Failed to place order:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (orderPlaced) {
    return (
      <div className="min-h-[85vh] bg-theme-bg py-20 px-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', damping: 15 }}
          className="max-w-md w-full bg-theme-card border border-theme-border rounded-2xl p-8 shadow-2xl relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-gold" />
          <CheckCircle className="w-16 h-16 text-gold mx-auto mb-6" />
          <h2 className="font-display font-black text-3xl uppercase tracking-wider text-theme-text mb-2">ORDER PLACED!</h2>
          <p className="text-theme-muted text-xs uppercase tracking-widest mb-6">Thank you for shopping with RUSH</p>
          
          <div className="bg-theme-bg/50 border border-theme-border rounded-lg p-4 mb-6 text-left">
            <span className="text-[10px] text-theme-muted uppercase tracking-widest block mb-1">Order Ref ID</span>
            <span className="font-mono text-sm font-bold text-gold break-all">{placedOrderId}</span>
          </div>

          <p className="text-theme-muted text-xs leading-relaxed mb-8">
            Your order has been received. Our dispatch team will contact you shortly on <span className="text-theme-text font-bold">{formData.phone}</span> to confirm delivery.
          </p>

          <button
            onClick={() => onNavigate('/')}
            className="w-full py-4 bg-theme-text text-theme-bg hover:bg-gold hover:text-black font-bold uppercase tracking-widest text-xs transition-all duration-300 rounded cursor-pointer shadow-lg hover:shadow-gold/25"
          >
            Continue Shopping
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-theme-bg py-12 px-6">
      <div className="max-w-6xl mx-auto">
        
        {/* Back navigation */}
        <button
          onClick={() => onNavigate(-1)}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-theme-muted hover:text-gold transition-colors cursor-pointer mb-8 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Shop
        </button>

        <h2 className="font-display text-3xl md:text-4xl font-black uppercase text-theme-text mb-10 tracking-wide text-left">
          CHECKOUT
        </h2>

        {cartItems.length === 0 ? (
          <div className="py-24 text-center text-theme-muted bg-theme-card border border-theme-border rounded-xl">
            <ShoppingBag className="w-12 h-12 text-theme-muted mx-auto mb-4" />
            <p className="text-sm tracking-widest uppercase mb-6">Your shopping bag is empty.</p>
            <button
              onClick={() => onNavigate('/products')}
              className="px-8 py-3 bg-theme-text text-theme-bg font-bold uppercase tracking-widest text-xs hover:bg-gold hover:text-black transition-colors rounded cursor-pointer"
            >
              Shop Collection
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Form */}
            <div className="lg:col-span-7">
              <form onSubmit={handleSubmit} className="bg-theme-card border border-theme-border rounded-2xl p-6 md:p-8 space-y-6 text-left shadow-xl">
                <h3 className="font-display font-bold uppercase text-theme-text text-sm tracking-widest border-b border-theme-border pb-4 mb-4">
                  Delivery Details
                </h3>

                {/* Name */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-gold" />
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="w-full bg-theme-bg/60 border border-theme-border rounded px-4 py-3 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                    <Phone className="w-3.5 h-3.5 text-gold" />
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="077XXXXXXXX"
                    className="w-full bg-theme-bg/60 border border-theme-border rounded px-4 py-3 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                {/* Address */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold" />
                    Delivery Address *
                  </label>
                  <textarea
                    name="address"
                    required
                    rows="3"
                    value={formData.address}
                    onChange={handleInputChange}
                    placeholder="House number, Street, Suburb"
                    className="w-full bg-theme-bg/60 border border-theme-border rounded px-4 py-3 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors resize-none"
                  />
                </div>

                {/* City */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-theme-muted flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold" />
                    City / Town *
                  </label>
                  <input
                    type="text"
                    name="city"
                    required
                    value={formData.city}
                    onChange={handleInputChange}
                    placeholder="Colombo, Kandy, etc."
                    className="w-full bg-theme-bg/60 border border-theme-border rounded px-4 py-3 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                {/* Order Notes */}
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-wider text-theme-muted">
                    Order Note (Optional)
                  </label>
                  <textarea
                    name="note"
                    rows="2"
                    value={formData.note}
                    onChange={handleInputChange}
                    placeholder="Instructions for courier, size/color requests..."
                    className="w-full bg-theme-bg/60 border border-theme-border rounded px-4 py-3 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors resize-none"
                  />
                </div>

                {/* Payment Notice */}
                <div className="border border-gold/25 bg-gold/5 rounded-xl p-4 flex items-start gap-3 mt-8">
                  <CreditCard className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs font-bold text-theme-text uppercase tracking-wider mb-1">Cash on Delivery (COD)</h4>
                    <p className="text-[10px] text-theme-muted leading-relaxed">
                      Only Cash on Delivery is available currently. You will pay the courier when you receive your package.
                    </p>
                  </div>
                </div>

                {/* Submit button */}
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4.5 bg-theme-text text-theme-bg hover:bg-gold hover:text-black font-bold uppercase tracking-widest text-xs transition-colors duration-300 rounded cursor-pointer shadow-lg hover:shadow-gold/25 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Processing Order...' : 'Confirm & Place Order'}
                </motion.button>
              </form>
            </div>

            {/* Right Column: Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-theme-card border border-theme-border rounded-2xl p-6 md:p-8 text-left shadow-xl">
                <h3 className="font-display font-bold uppercase text-theme-text text-sm tracking-widest border-b border-theme-border pb-4 mb-4">
                  Bag Summary
                </h3>

                {/* Cart items list */}
                <div className="divide-y divide-theme-border/60 max-h-[35vh] overflow-y-auto pr-2 mb-6">
                  {cartItems.map((item) => (
                    <div key={item.id} className="py-4 flex gap-4 items-center">
                      <img src={item.image} alt={item.name} className="w-12 h-15 object-cover rounded bg-neutral-900 border border-theme-border" />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold text-theme-text truncate uppercase tracking-wider">{item.name}</h4>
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

                {/* Order Totals */}
                <div className="space-y-3 border-t border-theme-border/60 pt-6">
                  <div className="flex justify-between text-xs text-theme-muted">
                    <span>Subtotal</span>
                    <span className="font-mono">Rs. {cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-xs text-theme-muted">
                    <span>Delivery</span>
                    <span className="font-mono">
                      {deliveryFee === 0 ? 'FREE' : `Rs. ${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-bold text-theme-text border-t border-theme-border/40 pt-3 mt-3">
                    <span>Total Cost</span>
                    <span className="font-mono text-gold text-lg">Rs. {finalTotal.toLocaleString()}</span>
                  </div>
                </div>

                {/* Security Tag */}
                <div className="mt-8 pt-4 border-t border-theme-border/40 flex items-center justify-center gap-2 text-[10px] text-theme-muted uppercase tracking-widest font-semibold">
                  <ShieldCheck className="w-4 h-4 text-gold" />
                  Secure Checkout Guaranteed
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
