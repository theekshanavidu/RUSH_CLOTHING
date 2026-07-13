import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Star, ChevronLeft, ChevronRight, Loader2 } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import { useScrollReveal } from '../hooks/useScrollReveal';


export default function Home({ onNavigate, onAddToCart }) {
  const { products, loading } = useProducts();

  // Group products by tags
  const limitedEditionProducts = products.filter((p) => p.tag === 'limited');
  const topSaleProducts = products.filter((p) => p.tag === 'top-sale');
  const discountedProducts = products.filter((p) => p.tag === 'discounted');

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center text-theme-muted">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="relative bg-theme-bg flex flex-col">

      {/* 1. Hangers backdrop Hero */}
      <div className="relative min-h-[92vh] flex items-center justify-center overflow-hidden bg-black select-none">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-40 scale-100"
          style={{ backgroundImage: `url('/hangers_bg.png')` }}
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-black/80 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-xl">
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12"
          >
            <img
              src="/logo.png"
              alt="RUSH"
              className="w-80 md:w-[450px] h-auto drop-shadow-[0_0_35px_rgba(212,175,55,0.2)]"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.6 }}
          >
            <button
              onClick={() => onNavigate('/products')}
              className="px-10 py-4.5 bg-white hover:bg-gold text-black font-extrabold uppercase tracking-[0.25em] text-xs rounded transition-all duration-300 shadow-xl hover:scale-105 active:scale-95 cursor-pointer"
            >
              EXPLORE COLLECTION
            </button>
          </motion.div>
        </div>
      </div>

      {/* 2. Categories Grid Section */}
      <CategoriesSection onNavigate={onNavigate} />

      {/* 3. Horizontal Scrollable Rows */}
      <section className="bg-theme-card/10 pb-16">
        <ProductRow title="LIMITED EDITION" subtitle="Exclusive Drops" productsList={limitedEditionProducts} onNavigate={onNavigate} />
        <ProductRow title="TOP SALE" subtitle="Most Popular" productsList={topSaleProducts} onNavigate={onNavigate} />
        <ProductRow title="DISCOUNTED" subtitle="Special Offers" productsList={discountedProducts} onNavigate={onNavigate} />
      </section>

    </div>
  );
}




// ─── Categories Section ───────────────────────────────────────────────────────
function CategoriesSection({ onNavigate }) {
  const { ref: headingRef, isVisible: headingVisible } = useScrollReveal();
  const { ref: card1Ref, isVisible: card1Visible } = useScrollReveal();
  const { ref: card2Ref, isVisible: card2Visible } = useScrollReveal();
  const { ref: card3Ref, isVisible: card3Visible } = useScrollReveal();

  return (
    <section className="py-20 px-6 max-w-7xl mx-auto w-full text-left">
      {/* Heading */}
      <div
        ref={headingRef}
        className={`mb-12 reveal ${headingVisible ? 'reveal-visible' : ''}`}
      >
        <span className="text-[10px] tracking-[0.5em] text-gold uppercase font-bold block mb-2">
          Categories
        </span>
        <h2 className="font-display text-2xl md:text-4xl font-black uppercase text-theme-text tracking-wide">
          SHOP BY SEGMENT
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Card 1 */}
        <div
          ref={card1Ref}
          onClick={() => onNavigate('/products?category=Outerwear')}
          className={`relative h-64 md:h-80 rounded-xl overflow-hidden cursor-pointer group border border-theme-border reveal-left reveal-delay-100 ${card1Visible ? 'reveal-visible' : ''}`}
        >
          <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url('/bomber.png')` }} />
          <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors" />
          <div className="absolute bottom-6 left-6 z-10">
            <span className="text-[9px] tracking-widest text-gold font-bold uppercase block mb-1">Segment</span>
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">Outerwear</h3>
          </div>
        </div>

        {/* Card 2 */}
        <div
          ref={card2Ref}
          onClick={() => onNavigate('/products?category=Essentials')}
          className={`relative h-64 md:h-80 rounded-xl overflow-hidden cursor-pointer group border border-theme-border reveal-scale reveal-delay-200 ${card2Visible ? 'reveal-visible' : ''}`}
        >
          <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url('/tee.png')` }} />
          <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors" />
          <div className="absolute bottom-6 left-6 z-10">
            <span className="text-[9px] tracking-widest text-gold font-bold uppercase block mb-1">Segment</span>
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">Essentials</h3>
          </div>
        </div>

        {/* Card 3 */}
        <div
          ref={card3Ref}
          onClick={() => onNavigate('/products?category=Bottoms')}
          className={`relative h-64 md:h-80 rounded-xl overflow-hidden cursor-pointer group border border-theme-border reveal-right reveal-delay-300 ${card3Visible ? 'reveal-visible' : ''}`}
        >
          <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: `url('/pants.png')` }} />
          <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors" />
          <div className="absolute bottom-6 left-6 z-10">
            <span className="text-[9px] tracking-widest text-gold font-bold uppercase block mb-1">Segment</span>
            <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">Bottoms</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Individual Product Card with scroll reveal ───────────────────────────────
function ProductCard({ product, index, onNavigate }) {
  const { ref, isVisible } = useScrollReveal({ threshold: 0.08 });
  const delayClass = `reveal-delay-${Math.min((index % 4) * 100 + 100, 400)}`;

  return (
    <div
      ref={ref}
      onClick={() => onNavigate(`/product/${product.id}`)}
      className={`w-72 shrink-0 snap-start bg-theme-card rounded-xl overflow-hidden border border-theme-border hover:border-gold/30 transition-all duration-300 cursor-pointer group reveal ${delayClass} ${isVisible ? 'reveal-visible' : ''}`}
    >
      {/* Product Image */}
      <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span className="absolute top-3 left-3 text-[8px] font-bold uppercase tracking-wider bg-theme-bg/90 text-theme-text px-2.5 py-1 rounded-full border border-theme-border">
          {product.category}
        </span>
      </div>

      {/* Product Text Details */}
      <div className="p-5 flex flex-col justify-between">
        <div>
          <h4 className="font-display font-bold text-sm text-theme-text tracking-wide group-hover:text-gold transition-colors truncate">
            {product.name}
          </h4>
          <div className="flex gap-1 mt-1.5 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-gold stroke-gold" />
            ))}
          </div>
        </div>

        <div className="flex justify-between items-center pt-3 border-t border-theme-border">
          <div>
            <span className="text-[9px] text-theme-muted uppercase tracking-wider block">Price</span>
            <span className="text-sm font-bold text-theme-text">
              Rs. {product.price.toLocaleString()}
            </span>
          </div>
          <div className="w-8 h-8 rounded-full bg-theme-bg border border-theme-border text-theme-text flex items-center justify-center group-hover:bg-gold group-hover:text-black transition-all">
            <Plus className="w-3.5 h-3.5" />
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Horizontal Product Scroll Row ───────────────────────────────────────────
function ProductRow({ title, subtitle, productsList, onNavigate }) {
  const scrollContainerRef = React.useRef(null);
  const { ref: rowRef, isVisible: rowVisible } = useScrollReveal();

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320;
      const newScrollLeft = direction === 'left'
        ? scrollContainerRef.current.scrollLeft - scrollAmount
        : scrollContainerRef.current.scrollLeft + scrollAmount;
      scrollContainerRef.current.scrollTo({ left: newScrollLeft, behavior: 'smooth' });
    }
  };

  return (
    <div className="py-12 border-b border-theme-border/60 text-left relative group/row">
      {/* Row Header */}
      <div
        ref={rowRef}
        className={`px-6 max-w-7xl mx-auto mb-8 flex justify-between items-end reveal ${rowVisible ? 'reveal-visible' : ''}`}
      >
        <div>
          <span className="text-[9px] tracking-[0.5em] text-gold uppercase font-bold block mb-2">
            {subtitle}
          </span>
          <h3 className="font-display text-2xl md:text-3xl font-black uppercase text-theme-text tracking-wide">
            {title}
          </h3>
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-2">
          <button
            onClick={() => handleScroll('left')}
            className="w-8 h-8 rounded-full bg-theme-card border border-theme-border text-theme-text flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-all duration-300 cursor-pointer"
            aria-label="Scroll Left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleScroll('right')}
            className="w-8 h-8 rounded-full bg-theme-card border border-theme-border text-theme-text flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-all duration-300 cursor-pointer"
            aria-label="Scroll Right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scrollable Container */}
      <div
        ref={scrollContainerRef}
        className="w-full overflow-x-auto hide-scrollbar snap-x snap-mandatory px-6 max-w-7xl mx-auto flex gap-6 pb-6 scroll-smooth"
      >
        {productsList.map((product, index) => (
          <ProductCard
            key={product.id}
            product={product}
            index={index}
            onNavigate={onNavigate}
          />
        ))}
      </div>
    </div>
  );
}
