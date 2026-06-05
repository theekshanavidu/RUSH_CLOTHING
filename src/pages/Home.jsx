import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Plus, Star, X, Check, ChevronLeft, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';

export default function Home({ onNavigate, onAddToCart }) {
  // Quick View details inside Home Page
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('M');
  const [modalColor, setModalColor] = useState('');
  const [successMessage, setSuccessMessage] = useState(false);

  // Group products by tags
  const limitedEditionProducts = PRODUCTS.filter((p) => p.tag === 'limited');
  const topSaleProducts = PRODUCTS.filter((p) => p.tag === 'top-sale');
  const discountedProducts = PRODUCTS.filter((p) => p.tag === 'discounted');

  const openQuickView = (product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
    setModalColor(product.colors[0].name);
  };

  const handleAddToCart = (product) => {
    onAddToCart({
      id: `${product.id}-${selectedSize}-${modalColor}`,
      productId: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      color: modalColor,
      quantity: 1
    });

    setSuccessMessage(true);
    setTimeout(() => {
      setSuccessMessage(false);
    }, 2000);
  };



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
      <section className="py-20 px-6 max-w-7xl mx-auto w-full text-left">
        <div className="mb-12">
          <span className="text-[10px] tracking-[0.5em] text-gold uppercase font-bold block mb-2">
            Categories
          </span>
          <h2 className="font-display text-2xl md:text-4xl font-black uppercase text-theme-text tracking-wide">
            SHOP BY SEGMENT
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Category Card 1: Outerwear */}
          <div 
            onClick={() => onNavigate('/products?category=Outerwear')}
            className="relative h-64 md:h-80 rounded-xl overflow-hidden cursor-pointer group border border-theme-border"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
              style={{ backgroundImage: `url('/bomber.png')` }}
            />
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors" />
            <div className="absolute bottom-6 left-6 z-10">
              <span className="text-[9px] tracking-widest text-gold font-bold uppercase block mb-1">Segment</span>
              <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">Outerwear</h3>
            </div>
          </div>

          {/* Category Card 2: Essentials */}
          <div 
            onClick={() => onNavigate('/products?category=Essentials')}
            className="relative h-64 md:h-80 rounded-xl overflow-hidden cursor-pointer group border border-theme-border"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
              style={{ backgroundImage: `url('/tee.png')` }}
            />
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors" />
            <div className="absolute bottom-6 left-6 z-10">
              <span className="text-[9px] tracking-widest text-gold font-bold uppercase block mb-1">Segment</span>
              <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">Essentials</h3>
            </div>
          </div>

          {/* Category Card 3: Bottoms */}
          <div 
            onClick={() => onNavigate('/products?category=Bottoms')}
            className="relative h-64 md:h-80 rounded-xl overflow-hidden cursor-pointer group border border-theme-border"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700" 
              style={{ backgroundImage: `url('/pants.png')` }}
            />
            <div className="absolute inset-0 bg-black/60 group-hover:bg-black/50 transition-colors" />
            <div className="absolute bottom-6 left-6 z-10">
              <span className="text-[9px] tracking-widest text-gold font-bold uppercase block mb-1">Segment</span>
              <h3 className="font-display text-xl font-bold text-white uppercase tracking-wider">Bottoms</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Horizontal Scrollable Rows */}
      <section className="bg-theme-card/10 pb-16">
        <ProductRow title="LIMITED EDITION" subtitle="Exclusive Drops" productsList={limitedEditionProducts} openQuickView={openQuickView} />
        <ProductRow title="TOP SALE" subtitle="Most Popular" productsList={topSaleProducts} openQuickView={openQuickView} />
        <ProductRow title="DISCOUNTED" subtitle="Special Offers" productsList={discountedProducts} openQuickView={openQuickView} />
      </section>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative w-full max-w-4xl bg-theme-bg border border-theme-border rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-theme-card border border-theme-border flex items-center justify-center text-theme-muted hover:text-theme-text transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="w-full md:w-1/2 bg-neutral-950 flex items-center justify-center p-4">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-auto max-h-[40vh] md:max-h-[60vh] object-contain"
                />
              </div>

              <div className="w-full md:w-1/2 p-8 flex flex-col justify-between text-left">
                <div>
                  <span className="text-[10px] font-bold text-gold uppercase tracking-[0.3em] block mb-2">
                    {selectedProduct.category}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl text-theme-text tracking-wide mb-4">
                    {selectedProduct.name}
                  </h3>
                  
                  <div className="mb-6">
                    <span className="text-[10px] text-theme-muted uppercase tracking-widest block mb-1">Price</span>
                    <span className="text-2xl font-black text-theme-text">
                      Rs. {selectedProduct.price.toLocaleString()}
                    </span>
                  </div>

                  <p className="text-theme-muted text-xs leading-relaxed mb-6 font-light">
                    {selectedProduct.description}
                  </p>

                  <div className="mb-6">
                    <span className="text-[10px] text-theme-muted uppercase tracking-widest block mb-2">Select Color</span>
                    <div className="flex gap-3">
                      {selectedProduct.colors.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setModalColor(color.name)}
                          className={`w-7 h-7 rounded-full border-2 cursor-pointer flex items-center justify-center transition-all ${
                            modalColor === color.name 
                              ? 'border-gold scale-110 shadow-lg shadow-gold/20' 
                              : 'border-transparent hover:scale-105'
                          } ${color.class}`}
                          title={color.name}
                        >
                          {modalColor === color.name && (
                            <Check className="w-3.5 h-3.5 text-gold" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-8">
                    <span className="text-[10px] text-theme-muted uppercase tracking-widest block mb-2">Select Size</span>
                    <div className="flex gap-2">
                      {selectedProduct.sizes.map((size) => (
                        <button
                          key={size}
                          onClick={() => setSelectedSize(size)}
                          className={`w-10 h-10 border text-xs font-bold transition-all rounded cursor-pointer ${
                            selectedSize === size 
                              ? 'border-gold bg-gold text-black border-gold' 
                              : 'border-theme-border text-theme-muted hover:border-gold hover:text-gold'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => handleAddToCart(selectedProduct)}
                    className="w-full py-4 bg-theme-text text-theme-bg hover:bg-gold hover:text-black font-bold uppercase tracking-widest text-xs transition-colors duration-300 rounded cursor-pointer shadow-lg hover:shadow-gold/25"
                  >
                    Add To Bag
                  </button>
                  
                  {successMessage && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center text-xs font-bold text-gold tracking-widest"
                    >
                      ✓ Product added to your bag!
                    </motion.div>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}

// Horizontal Product Scroll Row Component with navigation controls
function ProductRow({ title, subtitle, productsList, openQuickView }) {
  const scrollContainerRef = React.useRef(null);

  const handleScroll = (direction) => {
    if (scrollContainerRef.current) {
      const scrollAmount = 320; // width of product card + gap
      const newScrollLeft = direction === 'left' 
        ? scrollContainerRef.current.scrollLeft - scrollAmount 
        : scrollContainerRef.current.scrollLeft + scrollAmount;
      
      scrollContainerRef.current.scrollTo({
        left: newScrollLeft,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="py-12 border-b border-theme-border/60 text-left relative group/row">
      <div className="px-6 max-w-7xl mx-auto mb-8 flex justify-between items-end">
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
        {productsList.map((product) => (
          <div 
            key={product.id}
            className="w-72 shrink-0 snap-start bg-theme-card rounded-xl overflow-hidden border border-theme-border hover:border-gold/30 transition-all duration-300"
          >
            {/* Product Image */}
            <div 
              className="relative aspect-[4/5] bg-neutral-900 overflow-hidden cursor-pointer"
              onClick={() => openQuickView(product)}
            >
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
              />
              <span className="absolute top-3 left-3 text-[8px] font-bold uppercase tracking-wider bg-theme-bg/90 text-theme-text px-2.5 py-1 rounded-full border border-theme-border">
                {product.category}
              </span>
            </div>

            {/* Product Text Details */}
            <div className="p-5 flex flex-col justify-between">
              <div>
                <h4 
                  onClick={() => openQuickView(product)}
                  className="font-display font-bold text-sm text-theme-text tracking-wide cursor-pointer hover:text-gold transition-colors truncate"
                >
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
                <button 
                  onClick={() => openQuickView(product)}
                  className="w-8 h-8 rounded-full bg-theme-bg border border-theme-border text-theme-text flex items-center justify-center hover:bg-gold hover:text-black transition-all cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
