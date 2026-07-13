import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { db } from '../firebase';
import {
  doc, getDoc, collection, addDoc, query, where, getDocs, serverTimestamp
} from 'firebase/firestore';
import StarRating from '../components/StarRating';
import { CheckCircle, Loader2, ShoppingBag, AlertCircle, Star } from 'lucide-react';

export default function ReviewPage({ orderId, onNavigate }) {
  const [order, setOrder]         = useState(null);
  const [loading, setLoading]     = useState(true);
  const [error, setError]         = useState('');
  const [alreadyDone, setAlreadyDone] = useState(false);

  // per-product review state: { [productDocId]: { rating, text } }
  const [reviews, setReviews]     = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted]   = useState(false);

  // ── Load order ────────────────────────────────────────────────
  useEffect(() => {
    if (!orderId) { setError('Invalid review link.'); setLoading(false); return; }

    (async () => {
      try {
        const orderSnap = await getDoc(doc(db, 'orders', orderId));
        if (!orderSnap.exists()) { setError('Order not found.'); setLoading(false); return; }

        const orderData = { id: orderSnap.id, ...orderSnap.data() };

        if (!['shipped', 'delivered'].includes(orderData.status)) {
          setError('Reviews are only available after your order has been shipped.');
          setLoading(false);
          return;
        }

        // Check if already reviewed (any product of this order)
        const existingQ = query(collection(db, 'reviews'), where('orderId', '==', orderId));
        const existingSnap = await getDocs(existingQ);
        if (!existingSnap.empty) { setAlreadyDone(true); setLoading(false); return; }

        setOrder(orderData);

        // Initialize blank review state per product
        const initial = {};
        (orderData.items || []).forEach((item) => {
          const key = item.productDocId || item.productId;
          if (key) initial[key] = { rating: 0, text: '' };
        });
        setReviews(initial);
      } catch (err) {
        console.error("Review page order fetch failed:", err);
        setError(`Could not load your order. (Error details: ${err.code || err.message || err})`);
      } finally {
        setLoading(false);
      }
    })();
  }, [orderId]);

  const handleReviewChange = (key, field, val) => {
    setReviews(prev => ({ ...prev, [key]: { ...prev[key], [field]: val } }));
  };

  const handleSubmit = async () => {
    // Validate at least one rating given
    const entries = Object.entries(reviews);
    const hasRating = entries.some(([, r]) => r.rating > 0);
    if (!hasRating) { alert('Please rate at least one product before submitting.'); return; }

    setSubmitting(true);
    try {
      for (const [productDocId, review] of entries) {
        if (review.rating === 0) continue; // skip unrated items
        // Find item info
        const item = (order.items || []).find(
          (i) => (i.productDocId || i.productId) === productDocId
        );
        await addDoc(collection(db, 'reviews'), {
          orderId,
          productDocId,
          productName: item?.name || '',
          productImage: item?.image || '',
          customerName: order.customer?.name || 'Anonymous',
          rating: review.rating,
          text: review.text.trim(),
          createdAt: serverTimestamp()
        });
      }
      setSubmitted(true);
    } catch (err) {
      console.error(err);
      alert('Failed to submit reviews. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  // ── Loading ───────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen bg-theme-bg flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    );
  }

  // ── Error state ───────────────────────────────────────────────
  if (error) {
    return (
      <div className="min-h-screen bg-theme-bg flex flex-col items-center justify-center px-6 text-center gap-6">
        <AlertCircle className="w-12 h-12 text-theme-muted" />
        <p className="text-sm text-theme-muted uppercase tracking-widest max-w-sm">{error}</p>
        <button
          onClick={() => onNavigate('/')}
          className="px-8 py-3 border border-theme-border text-theme-text text-xs uppercase tracking-widest hover:border-gold hover:text-gold transition-colors cursor-pointer rounded"
        >
          Back to Store
        </button>
      </div>
    );
  }

  // ── Already reviewed ──────────────────────────────────────────
  if (alreadyDone) {
    return (
      <div className="min-h-screen bg-theme-bg flex flex-col items-center justify-center px-6 text-center gap-6">
        <CheckCircle className="w-14 h-14 text-gold" />
        <div>
          <p className="font-display font-black text-xl uppercase tracking-widest text-theme-text mb-2">Already Reviewed</p>
          <p className="text-xs text-theme-muted uppercase tracking-widest">You have already submitted your feedback for this order.</p>
        </div>
        <button
          onClick={() => onNavigate('/')}
          className="px-8 py-3 bg-theme-text text-theme-bg hover:bg-gold hover:text-black text-xs uppercase tracking-widest font-bold transition-colors cursor-pointer rounded"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  // ── Submitted success ─────────────────────────────────────────
  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="min-h-screen bg-theme-bg flex flex-col items-center justify-center px-6 text-center gap-6"
      >
        <div className="relative">
          <div className="w-24 h-24 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center mx-auto">
            <CheckCircle className="w-12 h-12 text-gold" />
          </div>
          <div className="absolute -top-1 -right-1 flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-gold text-gold" style={{ transform: `rotate(${i * 15 - 30}deg)` }} />
            ))}
          </div>
        </div>
        <div>
          <p className="font-display font-black text-2xl uppercase tracking-widest text-theme-text mb-2">Thank You!</p>
          <p className="text-xs text-theme-muted uppercase tracking-widest max-w-xs mx-auto">
            Your review helps other shoppers. We truly appreciate your feedback.
          </p>
        </div>
        <button
          onClick={() => onNavigate('/')}
          className="px-8 py-3 bg-gold text-black hover:bg-gold/90 text-xs uppercase tracking-widest font-black transition-colors cursor-pointer rounded shadow-lg shadow-gold/20"
        >
          Continue Shopping
        </button>
      </motion.div>
    );
  }

  // ── Review Form ───────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-theme-bg py-16 px-6">
      <div className="max-w-2xl mx-auto space-y-10">

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-3">
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-gold text-gold opacity-80" />
            ))}
          </div>
          <h1 className="font-display font-black text-3xl md:text-4xl uppercase tracking-wider text-theme-text">
            Rate Your Order
          </h1>
          <p className="text-xs text-theme-muted uppercase tracking-widest">
            Order #{orderId.slice(-8).toUpperCase()} · {order.customer?.name}
          </p>
          <p className="text-xs text-theme-muted max-w-sm mx-auto leading-relaxed">
            Share your honest experience to help the community make better choices.
          </p>
        </motion.div>

        {/* Product Review Cards */}
        <div className="space-y-6">
          {(order.items || []).map((item, idx) => {
            const key = item.productDocId || item.productId;
            if (!key) return null;
            const rev = reviews[key] || { rating: 0, text: '' };

            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.08 }}
                className="bg-theme-card border border-theme-border rounded-2xl p-6 space-y-5 shadow-xl"
              >
                {/* Product info */}
                <div className="flex items-center gap-4">
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-16 h-20 object-cover rounded-lg border border-theme-border/60 bg-neutral-900 shrink-0"
                    />
                  )}
                  <div>
                    <h3 className="font-bold text-theme-text uppercase tracking-wider text-sm">{item.name}</h3>
                    <p className="text-[10px] text-theme-muted mt-0.5">
                      {item.color && <span>{item.color} · </span>}
                      {item.size && <span>Size {item.size}</span>}
                    </p>
                    <p className="text-[10px] text-theme-muted">Qty: {item.quantity}</p>
                  </div>
                </div>

                {/* Star rating */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-theme-muted block">Your Rating *</span>
                  <StarRating value={rev.rating} onChange={(r) => handleReviewChange(key, 'rating', r)} size="lg" />
                  {rev.rating > 0 && (
                    <p className="text-[10px] text-gold font-bold uppercase tracking-widest">
                      {['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!'][rev.rating]}
                    </p>
                  )}
                </div>

                {/* Written review */}
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-theme-muted block">Your Review (optional)</span>
                  <textarea
                    value={rev.text}
                    onChange={(e) => handleReviewChange(key, 'text', e.target.value)}
                    maxLength={500}
                    rows={3}
                    placeholder="Share your thoughts about quality, fit, and overall experience..."
                    className="w-full bg-neutral-950 border border-theme-border rounded-lg px-4 py-3 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors resize-none"
                  />
                  <p className="text-[9px] text-theme-muted text-right">{rev.text.length}/500</p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Submit */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={handleSubmit}
          disabled={submitting}
          className="w-full py-4 bg-gold text-black hover:bg-gold/90 font-black uppercase tracking-[0.2em] text-xs transition-all rounded-xl shadow-lg shadow-gold/20 cursor-pointer disabled:opacity-60 flex items-center justify-center gap-2"
        >
          {submitting ? (
            <><Loader2 className="w-4 h-4 animate-spin" /> Submitting...</>
          ) : (
            <><Star className="w-4 h-4 fill-black" /> Submit Reviews</>
          )}
        </motion.button>

        <p className="text-center text-[9px] text-theme-muted uppercase tracking-widest pb-8">
          Reviews are public and help other shoppers make informed decisions.
        </p>

      </div>
    </div>
  );
}
