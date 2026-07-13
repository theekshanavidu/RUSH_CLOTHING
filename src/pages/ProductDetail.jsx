import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Star, Check, ShoppingBag, Package, RotateCcw, Shield, Loader2 } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProductReviews from '../components/ProductReviews';

export default function ProductDetail({ productId, onNavigate, onAddToCart }) {
  const { products, loading } = useProducts();
  const product = products.find((p) => p.id === Number(productId));

  const getHexValue = (cls) => {
    if (cls.startsWith('bg-[') && cls.endsWith(']')) {
      return cls.substring(4, cls.length - 1);
    }
    if (cls.startsWith('#')) return cls;
    return '#000000';
  };

  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [addedSuccess, setAddedSuccess] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0] || 'M');
      setSelectedColor(product.colors[0]?.name || '');
    }
  }, [product]);

  const { ref: relatedRef, isVisible: relatedVisible } = useScrollReveal({ threshold: 0.05 });

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center text-theme-muted">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-6">
        <p className="text-theme-muted text-sm uppercase tracking-widest mb-6">Product not found.</p>
        <button
          onClick={() => onNavigate('/products')}
          className="px-8 py-3 border border-theme-border text-theme-text text-xs uppercase tracking-widest hover:border-gold hover:text-gold transition-colors cursor-pointer"
        >
          Back to Collection
        </button>
      </div>
    );
  }

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const tagLabels = {
    limited: 'Limited Edition',
    'top-sale': 'Top Sale',
    discounted: 'Special Offer',
  };

  const handleAddToCart = () => {
    onAddToCart({
      id: `${product.id}-${selectedSize}-${selectedColor}`,
      productId: product.id,
      productDocId: product.docId || null,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity: 1,
    });
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  const selectedSizeStock = product.stock?.[`${selectedColor}-${selectedSize}`] ?? 10;
  const isOutOfStock = selectedSizeStock <= 0;

  return (
    <div className="min-h-screen bg-theme-bg">

      {/* ── Back Navigation ── */}
      <div className="px-6 md:px-12 pt-8 pb-4 max-w-7xl mx-auto">
        <button
          onClick={() => onNavigate(-1)}
          className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-theme-muted hover:text-gold transition-colors cursor-pointer group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform duration-200" />
          Back
        </button>
      </div>

      {/* ── Main Product Layout ── */}
      <div className="px-6 md:px-12 pb-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-start">

          {/* Left — Sticky Product Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:sticky lg:top-28 self-start"
          >
            <div className="relative bg-neutral-950 rounded-2xl overflow-hidden aspect-[4/5] flex items-center justify-center border border-theme-border">
              {/* Tag Badge */}
              {product.tag && (
                <span className="absolute top-5 left-5 z-10 text-[9px] font-bold uppercase tracking-[0.2em] bg-gold text-black px-3 py-1.5 rounded-full">
                  {tagLabels[product.tag]}
                </span>
              )}
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-contain p-8"
              />
            </div>
          </motion.div>

          {/* Right — Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            {/* Category + Name */}
            <div className="mb-6">
              <span className="text-[10px] font-bold text-gold uppercase tracking-[0.4em] block mb-3">
                {product.category}
              </span>
              <h1 className="font-display font-black text-3xl md:text-4xl lg:text-5xl text-theme-text uppercase tracking-wide leading-tight mb-4">
                {product.name}
              </h1>
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-gold stroke-gold" />
                ))}
                <span className="text-xs text-theme-muted ml-2 self-center">(5.0)</span>
              </div>
            </div>

            {/* Price */}
            <div className="mb-8 pb-8 border-b border-theme-border">
              <span className="text-[10px] text-theme-muted uppercase tracking-widest block mb-1">Price</span>
              <span className="text-4xl font-black text-theme-text tracking-tight">
                Rs. {product.price.toLocaleString()}
              </span>
            </div>

            {/* Description */}
            <p className="text-theme-muted text-sm leading-relaxed mb-8 font-light">
              {product.description}
            </p>

            {/* Color Selector */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold text-theme-text uppercase tracking-widest">
                  Color
                </span>
                <span className="text-xs text-gold font-medium">{selectedColor}</span>
              </div>
              <div className="flex gap-3">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    title={color.name}
                    className={`w-9 h-9 rounded-full border-2 cursor-pointer flex items-center justify-center transition-all duration-200 ${
                      selectedColor === color.name
                        ? 'border-gold scale-110 shadow-lg shadow-gold/25'
                        : 'border-transparent hover:scale-105 hover:border-white/30'
                    }`}
                    style={{ backgroundColor: getHexValue(color.class) }}
                  >
                    {selectedColor === color.name && (
                      <Check className="w-4 h-4 text-gold drop-shadow-sm" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mb-10">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] font-bold text-theme-text uppercase tracking-widest">
                  Size
                </span>
                <button
                  onClick={() => onNavigate('/size-guide')}
                  className="text-[10px] text-theme-muted underline hover:text-gold transition-colors cursor-pointer tracking-wider"
                >
                  Size Guide
                </button>
              </div>
              <div className="flex gap-2 flex-wrap">
                {product.sizes.map((size) => {
                  const isSizeOutOfStock = (product.stock?.[`${selectedColor}-${size}`] ?? 10) <= 0;
                  return (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[48px] h-12 px-4 border text-xs font-bold tracking-wider transition-all duration-200 rounded cursor-pointer relative ${
                        selectedSize === size
                          ? 'border-gold bg-gold text-black'
                          : isSizeOutOfStock
                            ? 'border-neutral-800 text-neutral-600 bg-neutral-900/30 opacity-50 line-through'
                            : 'border-theme-border text-theme-muted hover:border-gold hover:text-gold bg-transparent'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col gap-3 mb-10">
              <motion.button
                whileTap={isOutOfStock ? {} : { scale: 0.97 }}
                onClick={isOutOfStock ? null : handleAddToCart}
                disabled={isOutOfStock}
                className={`w-full py-4 font-bold uppercase tracking-[0.2em] text-xs transition-all duration-300 rounded flex items-center justify-center gap-2 ${
                  isOutOfStock
                    ? 'bg-neutral-900 border border-theme-border text-theme-muted cursor-not-allowed opacity-50'
                    : addedSuccess
                      ? 'bg-gold text-black'
                      : 'bg-theme-text text-theme-bg hover:bg-gold hover:text-black shadow-lg hover:shadow-gold/25'
                }`}
              >
                {isOutOfStock ? (
                  <>OUT OF STOCK</>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" />
                    {addedSuccess ? '✓ Added to Bag!' : 'Add to Bag'}
                  </>
                )}
              </motion.button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 py-6 border-t border-theme-border">
              {[
                { icon: Package, label: 'Free Delivery', sub: 'Orders over Rs. 5,000' },
                { icon: RotateCcw, label: 'Easy Returns', sub: '7-day return policy' },
                { icon: Shield, label: 'Authentic', sub: '100% genuine product' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex flex-col items-center text-center gap-1.5">
                  <Icon className="w-5 h-5 text-gold" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-theme-text">{label}</span>
                  <span className="text-[9px] text-theme-muted leading-tight">{sub}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Product Reviews Section ── */}
      <div className="border-t border-theme-border py-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="mb-10 text-left">
          <span className="text-[9px] tracking-[0.5em] text-gold uppercase font-bold block mb-2">
            Customer Feedback
          </span>
          <h2 className="font-display text-2xl md:text-3xl font-black uppercase text-theme-text tracking-wide">
            Ratings &amp; Reviews
          </h2>
        </div>
        <ProductReviews productDocId={product.docId} />
      </div>

      {/* ── Related Products ── */}
      {relatedProducts.length > 0 && (
        <div
          ref={relatedRef}
          className={`border-t border-theme-border py-16 px-6 md:px-12 max-w-7xl mx-auto reveal ${relatedVisible ? 'reveal-visible' : ''}`}
        >
          <div className="mb-10">
            <span className="text-[9px] tracking-[0.5em] text-gold uppercase font-bold block mb-2">
              You May Also Like
            </span>
            <h2 className="font-display text-2xl md:text-3xl font-black uppercase text-theme-text tracking-wide">
              Related Items
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {relatedProducts.map((related, i) => (
              <RelatedCard
                key={related.id}
                product={related}
                index={i}
                onNavigate={onNavigate}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Related Product Card ──────────────────────────────────────────────────────
function RelatedCard({ product, index, onNavigate }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.05 });
  const delays = ['reveal-delay-100', 'reveal-delay-200', 'reveal-delay-300', 'reveal-delay-400'];

  return (
    <div
      ref={ref}
      onClick={() => onNavigate(`/product/${product.id}`)}
      className={`group cursor-pointer reveal ${delays[index] || ''} ${isVisible ? 'reveal-visible' : ''}`}
    >
      <div className="relative aspect-[4/5] bg-neutral-950 rounded-xl overflow-hidden border border-theme-border mb-3 group-hover:border-gold/30 transition-colors duration-300">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <h4 className="font-display font-bold text-xs text-theme-text tracking-wide truncate group-hover:text-gold transition-colors">
        {product.name}
      </h4>
      <span className="text-xs text-theme-muted font-medium">
        Rs. {product.price.toLocaleString()}
      </span>
    </div>
  );
}
