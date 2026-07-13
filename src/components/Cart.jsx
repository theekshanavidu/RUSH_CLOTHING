import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

export default function Cart({ isOpen, onClose, cartItems, onUpdateQty, onRemoveItem, user, onLoginClick, onNavigate }) {
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const deliveryThreshold = 5000;
  const isFreeDelivery = subtotal >= deliveryThreshold;
  const deliveryFee = subtotal > 0 ? (isFreeDelivery ? 0 : 350) : 0;
  const total = subtotal + deliveryFee;

  const handleCheckoutClick = () => {
    if (!user) {
      onClose();
      onLoginClick();
      return;
    }
    onClose();
    onNavigate('/checkout');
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
            className="absolute inset-0 bg-black/75 backdrop-blur-sm"
          />

          {/* Cart Drawer */}
          <div className="absolute inset-y-0 right-0 max-w-full flex">
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 220 }}
              className="w-screen max-w-md bg-theme-bg border-l border-theme-border flex flex-col justify-between shadow-2xl h-full"
            >
              {/* Header */}
              <div className="p-6 border-b border-theme-border flex justify-between items-center bg-black/10">
                <h3 className="font-display font-black text-sm uppercase tracking-widest text-theme-text flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-gold" />
                  Your Bag ({cartItems.reduce((sum, i) => sum + i.quantity, 0)})
                </h3>
                <button 
                  onClick={onClose}
                  className="text-theme-muted hover:text-theme-text transition-colors cursor-pointer w-8 h-8 rounded-full bg-theme-card border border-theme-border flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6 hide-scrollbar">
                {cartItems.length === 0 ? (
                  <div className="h-full flex flex-col justify-center items-center text-center text-theme-muted py-12 space-y-4">
                    <ShoppingBag className="w-12 h-12 text-theme-border stroke-[1.5]" />
                    <div>
                      <p className="text-xs tracking-widest uppercase font-bold text-theme-text mb-1">Your bag is empty</p>
                      <p className="text-[10px] text-theme-muted leading-relaxed">Add premium items to get started.</p>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartItems.map((item) => (
                      <div 
                        key={item.id}
                        className="flex gap-4 p-4 rounded-xl bg-theme-card border border-theme-border hover:border-theme-border/60 transition-colors"
                      >
                        <img 
                          src={item.image} 
                          alt={item.name} 
                          className="w-16 h-20 object-cover bg-neutral-900 rounded border border-theme-border shrink-0"
                        />
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div className="text-left">
                            <h4 className="text-xs font-bold text-theme-text uppercase tracking-wider truncate">
                              {item.name}
                            </h4>
                            <p className="text-[9px] text-theme-muted uppercase tracking-widest mt-0.5 font-medium">
                              Size: {item.size} | Color: {item.color}
                            </p>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            {/* Quantity Selector */}
                            <div className="flex items-center gap-2 border border-theme-border rounded px-2 py-0.5 bg-black/20">
                              <button 
                                onClick={() => onUpdateQty(item.id, item.quantity - 1)}
                                className="text-theme-muted hover:text-theme-text cursor-pointer transition-colors"
                              >
                                <Minus className="w-2.5 h-2.5" />
                              </button>
                              <span className="text-[11px] text-theme-text font-bold w-4 text-center">
                                {item.quantity}
                              </span>
                              <button 
                                onClick={() => onUpdateQty(item.id, item.quantity + 1)}
                                className="text-theme-muted hover:text-theme-text cursor-pointer transition-colors"
                              >
                                <Plus className="w-2.5 h-2.5" />
                              </button>
                            </div>
                            
                            <span className="text-xs font-bold text-theme-text font-mono">
                              Rs. {(item.price * item.quantity).toLocaleString()}
                            </span>
                          </div>
                        </div>
                        
                        <button 
                          onClick={() => onRemoveItem(item.id)}
                          className="text-theme-muted hover:text-red-500 transition-colors self-start cursor-pointer w-7 h-7 rounded-full bg-black/20 flex items-center justify-center border border-theme-border/40"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Footer Calculations */}
              {cartItems.length > 0 && (
                <div className="p-6 border-t border-theme-border bg-theme-nav/10 space-y-4">
                  {/* Delivery Progress Bar */}
                  <div className="space-y-1.5 text-left bg-black/15 p-3 rounded-lg border border-theme-border/40">
                    <span className="text-[9px] uppercase tracking-wider text-theme-muted font-bold block">
                      {isFreeDelivery ? '🎉 You qualify for FREE Delivery!' : `Add Rs. ${(deliveryThreshold - subtotal).toLocaleString()} more for FREE Delivery`}
                    </span>
                    <div className="w-full bg-neutral-800 h-1 rounded-full overflow-hidden">
                      <div 
                        className="bg-gold h-full transition-all duration-500" 
                        style={{ width: `${Math.min((subtotal / deliveryThreshold) * 100, 100)}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-2 text-left">
                    <div className="flex justify-between text-xs text-theme-muted font-medium">
                      <span>Subtotal</span>
                      <span className="font-mono">Rs. {subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between text-xs text-theme-muted font-medium">
                      <span>Delivery Fee</span>
                      <span className="font-mono">{isFreeDelivery ? 'FREE' : `Rs. ${deliveryFee}`}</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold text-theme-text pt-2.5 border-t border-theme-border/60 mt-1">
                      <span>Total Cost</span>
                      <span className="font-mono text-gold text-base">Rs. {total.toLocaleString()}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCheckoutClick}
                    className="w-full py-4 bg-theme-text text-theme-bg hover:bg-gold hover:text-black font-bold uppercase tracking-widest text-xs transition-colors duration-300 rounded cursor-pointer shadow-lg hover:shadow-gold/25 flex items-center justify-center gap-2"
                  >
                    Proceed To Checkout
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
