import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, X, Star, Check } from 'lucide-react';

const PRODUCTS = [
  {
    id: 1,
    name: 'RUSH Premium Hoodie',
    price: 27000,
    priceUSD: 89,
    image: '/hoodie.png',
    category: 'Outerwear',
    description: 'Engineered from 480GSM ultra-heavyweight cotton loopback. Features a double-lined structured hood, drop shoulder silhouette, and premium embroidered tonal branding. Built to last generations.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Matte Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'Graphite', class: 'bg-[#374151] border-transparent' },
      { name: 'Sand', class: 'bg-[#d1c2a5] border-transparent' }
    ]
  },
  {
    id: 2,
    name: 'Minimalist Oversized Tee',
    price: 14000,
    priceUSD: 45,
    image: '/tee.png',
    category: 'Essentials',
    description: 'Constructed from 240GSM combed luxury organic cotton. Relaxed silhouette with a tight ribbed crewneck collar. A staple foundation piece for any modern streetwear collection.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: [
      { name: 'Matte Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'Core White', class: 'bg-white border-transparent' },
      { name: 'Stone Grey', class: 'bg-[#6b7280] border-transparent' }
    ]
  },
  {
    id: 3,
    name: 'Techwear Bomber Jacket',
    price: 39500,
    priceUSD: 129,
    image: '/bomber.png',
    category: 'Outerwear',
    description: 'Crafted with premium matte water-repellent nylon shell. Fully lined with satin, featuring double utility zipper, zippered cargo sleeve pockets, and heavy ribbed collar, cuffs, and hem.',
    sizes: ['M', 'L', 'XL'],
    colors: [
      { name: 'Matte Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'Olive Drab', class: 'bg-[#3f4b3b] border-transparent' }
    ]
  },
  {
    id: 4,
    name: 'Streetwear Cargo Joggers',
    price: 24000,
    priceUSD: 79,
    image: '/pants.png',
    category: 'Bottoms',
    description: 'Constructed from premium heavyweight stretch-cotton twill. Features deep dual-cargo utility pockets, custom buckle straps, elasticated ankle cuffs, and extra-long white drawstrings.',
    sizes: ['S', 'M', 'L'],
    colors: [
      { name: 'Matte Black', class: 'bg-[#0d0d0d] border-white/20' },
      { name: 'Dark Khaki', class: 'bg-[#7c725d] border-transparent' }
    ]
  }
];

export default function Collections({ products, onAddToCart, onNavigate }) {
  const getHexValue = (cls) => {
    if (cls.startsWith('bg-[') && cls.endsWith(']')) {
      return cls.substring(4, cls.length - 1);
    }
    if (cls.startsWith('#')) return cls;
    return '#000000';
  };
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('');
  const [successMessage, setSuccessMessage] = useState(false);

  const openQuickView = (product) => {
    setSelectedProduct(product);
    setSelectedSize(product.sizes[0]);
    setSelectedColor(product.colors[0].name);
  };

  const handleAddToCart = (product) => {
    onAddToCart({
      id: `${product.id}-${selectedSize}-${selectedColor}`,
      productId: product.id,
      productDocId: product.docId || null,
      name: product.name,
      price: product.price,
      image: product.image,
      size: selectedSize,
      color: selectedColor,
      quantity: 1
    });

    setSuccessMessage(true);
    setTimeout(() => {
      setSuccessMessage(false);
    }, 2000);
  };

  const selectedSizeStock = selectedProduct?.stock?.[`${selectedColor}-${selectedSize}`] ?? 10;
  const isOutOfStock = selectedSizeStock <= 0;

  return (
    <section id="collections" className="py-24 px-6 max-w-7xl mx-auto relative">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-4">
        <div>
          <span className="text-[10px] tracking-[0.5em] text-gold uppercase font-bold block mb-3">
            Current Drop
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-black uppercase text-theme-text tracking-wide">
            LIMITED COLLECTIONS
          </h2>
        </div>
        <p className="text-theme-muted text-xs md:text-sm max-w-md font-light leading-relaxed">
          Premium streetwear essentials designed with minimalist silhouettes and high-performance textile engineering.
        </p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {PRODUCTS.map((product) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="group relative flex flex-col bg-theme-card rounded-xl overflow-hidden border border-theme-border hover:border-gold/30 transition-all duration-300"
          >
            {/* Image Wrapper */}
            <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden cursor-pointer" onClick={() => openQuickView(product)}>
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              {/* Overlay on hover */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <button 
                  className="px-6 py-2.5 bg-white text-black text-xs font-semibold tracking-widest uppercase rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 cursor-pointer shadow-lg hover:bg-gold hover:text-black"
                >
                  Quick View
                </button>
              </div>
              
              {/* Category Tag */}
              <span className="absolute top-4 left-4 text-[9px] font-bold uppercase tracking-[0.2em] bg-theme-bg/80 text-theme-text px-3 py-1.5 rounded-full border border-theme-border">
                {product.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col flex-1 justify-between">
              <div>
                <h3 className="font-display font-bold text-base text-theme-text mb-2 tracking-wide group-hover:text-gold transition-colors duration-300">
                  {product.name}
                </h3>
                {/* Rating */}
                <div className="flex gap-1 mb-3">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-gold stroke-gold" />
                  ))}
                </div>
              </div>
              
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-theme-border">
                <div>
                  <span className="text-[10px] text-theme-muted uppercase tracking-widest block">Price</span>
                  <span className="text-base font-bold text-theme-text tracking-wide">
                    Rs. {product.price.toLocaleString()}
                  </span>
                </div>
                <button 
                  onClick={() => openQuickView(product)}
                  className="w-10 h-10 rounded-full bg-theme-card border border-theme-border text-theme-text flex items-center justify-center hover:bg-gold hover:text-black hover:border-gold transition-all duration-300 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            {/* Modal Box */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 180 }}
              className="relative w-full max-w-4xl bg-theme-bg border border-theme-border rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row max-h-[90vh] md:max-h-[85vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 z-20 w-8 h-8 rounded-full bg-theme-card border border-theme-border flex items-center justify-center text-theme-muted hover:text-theme-text transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Left Side: Image */}
              <div className="w-full md:w-1/2 bg-neutral-950 flex items-center justify-center p-4">
                <img 
                  src={selectedProduct.image} 
                  alt={selectedProduct.name} 
                  className="w-full h-auto max-h-[40vh] md:max-h-[60vh] object-contain"
                />
              </div>

              {/* Right Side: details */}
              <div className="w-full md:w-1/2 p-8 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-bold text-gold uppercase tracking-[0.3em] block mb-2">
                    {selectedProduct.category}
                  </span>
                  <h3 className="font-display font-extrabold text-2xl md:text-3xl text-theme-text tracking-wide mb-4">
                    {selectedProduct.name}
                  </h3>
                  
                  {/* Price */}
                  <div className="mb-6">
                    <span className="text-[10px] text-theme-muted uppercase tracking-widest block mb-1">Price</span>
                    <span className="text-2xl font-black text-theme-text">
                      Rs. {selectedProduct.price.toLocaleString()}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-theme-muted text-xs leading-relaxed mb-6 font-light">
                    {selectedProduct.description}
                  </p>

                  {/* Colors */}
                  <div className="mb-6">
                    <span className="text-[10px] text-theme-muted uppercase tracking-widest block mb-2">Select Color</span>
                    <div className="flex gap-3">
                      {selectedProduct.colors.map((color) => (
                        <button
                          key={color.name}
                          onClick={() => setSelectedColor(color.name)}
                          className={`w-7 h-7 rounded-full border-2 cursor-pointer flex items-center justify-center transition-all ${
                            selectedColor === color.name 
                              ? 'border-gold scale-110 shadow-lg shadow-gold/20' 
                              : 'border-transparent hover:scale-105'
                          }`}
                          style={{ backgroundColor: getHexValue(color.class) }}
                          title={color.name}
                        >
                          {selectedColor === color.name && (
                            <Check className="w-3.5 h-3.5 text-gold" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Sizes */}
                  <div className="mb-8">
                    <span className="text-[10px] text-theme-muted uppercase tracking-widest block mb-2">Select Size</span>
                    <div className="flex gap-2">
                      {selectedProduct.sizes.map((size) => {
                        const isSizeOutOfStock = (selectedProduct.stock?.[`${selectedColor}-${size}`] ?? 10) <= 0;
                        return (
                          <button
                            key={size}
                            onClick={() => setSelectedSize(size)}
                            className={`w-10 h-10 border text-xs font-bold transition-all rounded cursor-pointer relative ${
                              selectedSize === size 
                                ? 'border-gold bg-gold text-black border-gold' 
                                : isSizeOutOfStock
                                  ? 'border-neutral-800 text-neutral-600 bg-neutral-900/30 opacity-50 line-through'
                                  : 'border-theme-border text-theme-muted hover:border-gold hover:text-gold'
                            }`}
                          >
                            {size}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Add to Cart Actions */}
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => !isOutOfStock && handleAddToCart(selectedProduct)}
                    disabled={isOutOfStock}
                    className={`w-full py-4 font-bold uppercase tracking-widest text-xs transition-colors duration-300 rounded cursor-pointer ${
                      isOutOfStock
                        ? 'bg-neutral-900 border border-theme-border text-theme-muted cursor-not-allowed opacity-50'
                        : 'bg-theme-text text-theme-bg hover:bg-gold hover:text-black shadow-lg hover:shadow-gold/25'
                    }`}
                  >
                    {isOutOfStock ? 'OUT OF STOCK' : 'Add To Bag'}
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
    </section>
  );
}
