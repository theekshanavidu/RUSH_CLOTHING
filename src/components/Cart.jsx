import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, Send, Landmark, Truck, UserCheck } from 'lucide-react';

export default function Cart({ isOpen, onClose, cartItems, onUpdateQty, onRemoveItem, onClearCart, user, onLoginClick }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: '',
    paymentMethod: 'cod', // 'cod' or 'bank'
  });
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryFee = subtotal > 0 ? 350 : 0;
  const total = subtotal + deliveryFee;

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmitOrder = (e) => {
    if (e) e.preventDefault();
    if (!user) {
      onLoginClick();
      return;
    }
    if (cartItems.length === 0) return;
    if (!formData.name || !formData.phone || !formData.address) {
      alert('කරුණාකර සියලුම තොරතුරු ඇතුලත් කරන්න. (Please fill in all details)');
      return;
    }

    // Format WhatsApp message
    const orderDetails = cartItems.map(
      (item) => `👕 ${item.name} (${item.size} / ${item.color}) x ${item.quantity} - Rs. ${(item.price * item.quantity).toLocaleString()}`
    ).join('\n');

    const paymentText = formData.paymentMethod === 'cod' 
      ? '💵 Cash on Delivery (COD)' 
      : '🏛️ Bank Transfer (Receipt will be sent)';

    const message = `*RUSH CLOTHING - NEW ORDER* 🚀\n\n` +
      `*Customer Details:*\n` +
      `• Name: ${formData.name}\n` +
      `• Phone: ${formData.phone}\n` +
      `• Address: ${formData.address}\n` +
      `• Account: ${user.email} (${user.displayName || 'No Name'})\n\n` +
      `*Items Ordered:*\n${orderDetails}\n\n` +
      `*Payment Method:* ${paymentText}\n` +
      `*Subtotal:* Rs. ${subtotal.toLocaleString()}\n` +
      `*Delivery Fee:* Rs. ${deliveryFee.toLocaleString()}\n` +
      `*Total Amount:* Rs. ${total.toLocaleString()}\n\n` +
      `Thank you for shopping with RUSH! Custom order has been prepared.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/94714667630?text=${encodedMessage}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    setOrderPlaced(true);
    setTimeout(() => {
      onClearCart();
      setOrderPlaced(false);
      onClose();
    }, 2000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Cart Drawer */}
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-screen max-w-md glass-panel flex flex-col justify-between shadow-2xl h-full overflow-y-auto"
            >
              {/* Header */}
              <div className="p-6 border-b border-theme-border flex justify-between items-center bg-black/20">
                <h3 className="font-display font-bold text-lg text-theme-text tracking-wide">
                  YOUR BAG ({cartItems.length})
                </h3>
                <button 
                  onClick={onClose}
                  className="text-theme-muted hover:text-theme-text transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {orderPlaced ? (
                  <div className="h-full flex flex-col justify-center items-center text-center space-y-4">
                    <motion.div 
                      initial={{ scale: 0.5, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="w-16 h-16 rounded-full bg-gold/10 border border-gold flex items-center justify-center text-gold"
                    >
                      ✓
                    </motion.div>
                    <h4 className="font-display font-bold text-theme-text text-lg tracking-wide">
                      ORDER PREPARED!
                    </h4>
                    <p className="text-theme-muted text-xs max-w-xs leading-relaxed">
                      Redirecting to WhatsApp to complete your order details. Please send the pre-filled message.
                    </p>
                  </div>
                ) : cartItems.length === 0 ? (
                  <div className="h-full flex flex-col justify-center items-center text-center text-theme-muted py-12">
                    <span className="text-4xl mb-4">🛒</span>
                    <p className="text-xs tracking-widest uppercase">Your bag is empty</p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-4">
                      {cartItems.map((item) => (
                        <div 
                          key={item.id}
                          className="flex gap-4 p-4 rounded-xl bg-theme-card border border-theme-border"
                        >
                          <img 
                            src={item.image} 
                            alt={item.name} 
                            className="w-16 h-20 object-cover bg-neutral-900 rounded-lg border border-theme-border"
                          />
                          <div className="flex-1 flex flex-col justify-between">
                            <div>
                              <h4 className="text-sm font-semibold text-theme-text mb-1 tracking-wide">
                                {item.name}
                              </h4>
                              <p className="text-[10px] text-theme-muted uppercase tracking-wider mb-2">
                                Size: {item.size} | Color: {item.color}
                              </p>
                            </div>
                            
                            <div className="flex justify-between items-center">
                              {/* Quantity Selector */}
                              <div className="flex items-center gap-2 border border-theme-border rounded px-2 py-1 bg-black/20">
                                <button 
                                  onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                                  className="text-theme-muted hover:text-theme-text cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="text-xs text-theme-text font-bold w-4 text-center">
                                  {item.quantity}
                                </span>
                                <button 
                                  onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                                  className="text-theme-muted hover:text-theme-text cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                              
                              <span className="text-xs font-bold text-theme-text tracking-wide">
                                Rs. {(item.price * item.quantity).toLocaleString()}
                              </span>
                            </div>
                          </div>
                          
                          <button 
                            onClick={() => onRemoveItem(item.id)}
                            className="text-theme-muted hover:text-red-500 transition-colors self-start cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>

                    {/* Checkout Form & Login Gate */}
                    <div className="pt-6 border-t border-theme-border">
                      {!user ? (
                        <div className="p-6 rounded-xl bg-gold/5 border border-gold/20 text-center space-y-4 my-2">
                          <p className="text-xs text-theme-text leading-relaxed font-medium">
                            ඇණවුම සිදු කිරීමට කරුණාකර පළමුව ලොග් වන්න. <br />
                            (Please sign in to enter delivery details and complete order.)
                          </p>
                          <button
                            type="button"
                            onClick={onLoginClick}
                            className="px-6 py-2.5 bg-white text-black hover:bg-gold text-xs font-bold uppercase tracking-wider rounded transition-all cursor-pointer inline-flex items-center gap-2 shadow-md"
                          >
                            Sign In / Sign Up
                          </button>
                        </div>
                      ) : (
                        <form onSubmit={handleSubmitOrder} className="space-y-4">
                          <div className="flex items-center gap-2 mb-2 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                            <UserCheck className="w-4 h-4 text-green-500" />
                            <span className="text-[10px] text-green-500 font-bold uppercase tracking-widest">
                              Signed in: {user.displayName || user.email}
                            </span>
                          </div>

                          <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-gold mb-4">
                            Delivery Information
                          </h4>
                          
                          <div className="space-y-3">
                            <div>
                              <label className="text-[9px] uppercase tracking-widest text-theme-muted block mb-1">Name *</label>
                              <input 
                                type="text" 
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleInputChange}
                                placeholder="John Doe"
                                className="w-full bg-black/20 border border-theme-border rounded px-3 py-2 text-xs text-theme-text placeholder-gray-600 focus:outline-none focus:border-gold transition-colors"
                              />
                            </div>
                            <div>
                              <label className="text-[9px] uppercase tracking-widest text-theme-muted block mb-1">Mobile Number *</label>
                              <input 
                                type="tel" 
                                name="phone"
                                required
                                value={formData.phone}
                                onChange={handleInputChange}
                                placeholder="0714667630"
                                className="w-full bg-black/20 border border-theme-border rounded px-3 py-2 text-xs text-theme-text placeholder-gray-600 focus:outline-none focus:border-gold transition-colors"
                              />
                            </div>
                            <div>
                              <label className="text-[9px] uppercase tracking-widest text-theme-muted block mb-1">Delivery Address *</label>
                              <textarea 
                                name="address"
                                required
                                rows="2"
                                value={formData.address}
                                onChange={handleInputChange}
                                placeholder="No 123, Alawwa, Kurunegala."
                                className="w-full bg-black/20 border border-theme-border rounded px-3 py-2 text-xs text-theme-text placeholder-gray-600 focus:outline-none focus:border-gold transition-colors resize-none"
                              />
                            </div>
                          </div>

                          {/* Payment Methods */}
                          <div className="pt-4 border-t border-theme-border space-y-3">
                            <label className="text-[9px] uppercase tracking-widest text-theme-muted block">Payment Method</label>
                            
                            <div className="grid grid-cols-2 gap-3">
                              <button
                                type="button"
                                onClick={() => setFormData({ ...formData, paymentMethod: 'cod' })}
                                className={`p-3 rounded-lg border text-left cursor-pointer transition-all flex flex-col justify-between ${
                                  formData.paymentMethod === 'cod'
                                    ? 'border-gold bg-gold/5 text-gold'
                                    : 'border-theme-border text-theme-muted bg-black/10 hover:border-theme-text'
                                }`}
                              >
                                <Truck className="w-4 h-4 mb-2" />
                                <span className="text-[10px] font-bold uppercase tracking-wider">Cash on Delivery</span>
                              </button>

                              <button
                                type="button"
                                onClick={() => setFormData({ ...formData, paymentMethod: 'bank' })}
                                className={`p-3 rounded-lg border text-left cursor-pointer transition-all flex flex-col justify-between ${
                                  formData.paymentMethod === 'bank'
                                    ? 'border-gold bg-gold/5 text-gold'
                                    : 'border-theme-border text-theme-muted bg-black/10 hover:border-theme-text'
                                }`}
                              >
                                <Landmark className="w-4 h-4 mb-2" />
                                <span className="text-[10px] font-bold uppercase tracking-wider">Bank Transfer</span>
                              </button>
                            </div>

                            {/* Bank Details Sub-panel */}
                            {formData.paymentMethod === 'bank' && (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="p-4 rounded-lg bg-black/30 border border-theme-border space-y-2 text-[10px] text-theme-muted font-light"
                              >
                                <p className="font-bold text-theme-text uppercase tracking-wider">Bank Transfer Account:</p>
                                <p><span className="text-theme-muted">Bank:</span> Commercial Bank</p>
                                <p><span className="text-theme-muted">Branch:</span> Alawwa</p>
                                <p><span className="text-theme-muted">Account No:</span> 1234567890</p>
                                <p><span className="text-theme-muted">Name:</span> RUSH Clothing Co.</p>
                                <p className="text-gold text-[9px] mt-2 leading-relaxed">
                                  * Please deposit the money and send a receipt screenshot to our WhatsApp (071 466 7630) to process the order.
                                </p>
                              </motion.div>
                            )}
                          </div>
                        </form>
                      )}
                    </div>
                  </>
                )}
              </div>

              {/* Footer Calculations */}
              {cartItems.length > 0 && !orderPlaced && (
                <div className="p-6 border-t border-theme-border bg-theme-nav/30 space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex justify-between text-xs text-theme-muted">
                      <span>Subtotal</span>
                      <span>Rs. {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs text-theme-muted">
                      <span>Island-wide Delivery</span>
                      <span>Rs. {deliveryFee.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-theme-text pt-2 border-t border-theme-border">
                      <span>Total</span>
                      <span>Rs. {total.toLocaleString()}</span>
                    </div>
                  </div>

                  {user ? (
                    <button
                      onClick={handleSubmitOrder}
                      className="w-full py-4 bg-gold hover:bg-gold-dark text-black font-extrabold uppercase tracking-widest text-xs rounded transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg shadow-gold/10"
                    >
                      <Send className="w-3.5 h-3.5" /> Place Order via WhatsApp
                    </button>
                  ) : (
                    <button
                      onClick={onLoginClick}
                      className="w-full py-4 bg-white hover:bg-gold text-black font-extrabold uppercase tracking-widest text-xs rounded transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      Login To Place Order
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
