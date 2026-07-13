import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Star, ChevronDown, ChevronUp, Search as SearchIcon, Loader2 } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';

export default function Products({ onAddToCart, currentPath, onNavigate }) {
  const { products, loading } = useProducts();
  // Navigation & Filter States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [maxPrice, setMaxPrice] = useState(50000);
  const [selectedColor, setSelectedColor] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  // Expandable filters
  const [isCategoryOpen, setIsCategoryOpen] = useState(true);
  const [isPriceOpen, setIsPriceOpen] = useState(true);
  const [isColorOpen, setIsColorOpen] = useState(true);

  const categories = ['Outerwear', 'Essentials', 'Bottoms'];
  const colors = ['Black', 'Graphite', 'Sand', 'White', 'Grey', 'Olive', 'Khaki'];

  const handleCategoryToggle = (category) => {
    setSelectedCategories((prev) => 
      prev.includes(category) 
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategories([]);
    setMaxPrice(50000);
    setSelectedColor('');
    setSortBy('featured');
  };

  // Filtered & Sorted Products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search query filter
    if (searchQuery.trim() !== '') {
      result = result.filter((p) => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter((p) => selectedCategories.includes(p.category));
    }

    // Price filter
    result = result.filter((p) => p.price <= maxPrice);

    // Color filter
    if (selectedColor !== '') {
      result = result.filter((p) => 
        p.colors.some((c) => c.name.toLowerCase() === selectedColor.toLowerCase())
      );
    }

    // Sorting
    if (sortBy === 'low-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high-low') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [products, searchQuery, selectedCategories, maxPrice, selectedColor, sortBy]);

  if (loading) {
    return (
      <div className="min-h-[80vh] flex items-center justify-center text-theme-muted">
        <Loader2 className="w-8 h-8 animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="py-12 px-6 max-w-7xl mx-auto min-h-[80vh]">
      
      {/* Title */}
      <h2 className="font-display text-4xl md:text-5xl font-black uppercase text-theme-text mb-12 tracking-wide text-left">
        COLLECTION
      </h2>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        
        {/* Left column: Filters */}
        <div className="lg:col-span-1 space-y-8 text-left select-none">
          <div className="flex justify-between items-center border-b border-theme-border pb-4">
            <h3 className="font-display font-bold uppercase text-theme-text text-sm tracking-widest">
              Filters
            </h3>
            <button 
              onClick={handleResetFilters}
              className="text-xs text-theme-muted hover:text-gold underline transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>

          {/* Search bar inside filters */}
          <div className="relative">
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="SEARCH APPAREL..."
              className="w-full bg-theme-card border border-theme-border rounded px-4 py-2.5 pl-10 text-xs text-theme-text placeholder-theme-muted focus:outline-none focus:border-gold transition-colors"
            />
            <SearchIcon className="w-4 h-4 text-theme-muted absolute left-3 top-1/2 -translate-y-1/2" />
          </div>

          {/* Category Filter Widget */}
          <div className="border-b border-theme-border pb-6">
            <button 
              onClick={() => setIsCategoryOpen(!isCategoryOpen)}
              className="w-full flex justify-between items-center text-xs font-bold uppercase tracking-wider text-theme-text cursor-pointer py-2"
            >
              <span>Category</span>
              {isCategoryOpen ? <ChevronUp className="w-4 h-4 text-theme-muted" /> : <ChevronDown className="w-4 h-4 text-theme-muted" />}
            </button>
            <AnimatePresence>
              {isCategoryOpen && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-3 space-y-2.5 overflow-hidden"
                >
                  {categories.map((category) => (
                    <label key={category} className="flex items-center gap-3 text-xs text-theme-muted cursor-pointer hover:text-theme-text transition-colors">
                      <input 
                        type="checkbox"
                        checked={selectedCategories.includes(category)}
                        onChange={() => handleCategoryToggle(category)}
                        className="w-4 h-4 border border-theme-border bg-theme-card text-gold rounded focus:ring-0 cursor-pointer"
                      />
                      <span>{category}</span>
                    </label>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Price Filter Widget */}
          <div className="border-b border-theme-border pb-6">
            <button 
              onClick={() => setIsPriceOpen(!isPriceOpen)}
              className="w-full flex justify-between items-center text-xs font-bold uppercase tracking-wider text-theme-text cursor-pointer py-2"
            >
              <span>Price</span>
              {isPriceOpen ? <ChevronUp className="w-4 h-4 text-theme-muted" /> : <ChevronDown className="w-4 h-4 text-theme-muted" />}
            </button>
            <AnimatePresence>
              {isPriceOpen && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-4 space-y-3 overflow-hidden"
                >
                  <input 
                    type="range"
                    min="10000"
                    max="50000"
                    step="1000"
                    value={maxPrice}
                    onChange={(e) => setMaxPrice(Number(e.target.value))}
                    className="w-full accent-gold bg-theme-border h-1 rounded cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-theme-muted font-mono">
                    <span>Rs. 10,000</span>
                    <span className="text-gold font-bold">Rs. {maxPrice.toLocaleString()}</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Color Filter Widget */}
          <div className="border-b border-theme-border pb-6">
            <button 
              onClick={() => setIsColorOpen(!isColorOpen)}
              className="w-full flex justify-between items-center text-xs font-bold uppercase tracking-wider text-theme-text cursor-pointer py-2"
            >
              <span>Color</span>
              {isColorOpen ? <ChevronUp className="w-4 h-4 text-theme-muted" /> : <ChevronDown className="w-4 h-4 text-theme-muted" />}
            </button>
            <AnimatePresence>
              {isColorOpen && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-3 flex flex-wrap gap-2.5 overflow-hidden"
                >
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() => setSelectedColor(selectedColor === color ? '' : color)}
                      className={`px-3 py-1.5 rounded-full border text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                        selectedColor === color
                          ? 'border-gold bg-gold text-black'
                          : 'border-theme-border text-theme-muted bg-theme-card hover:border-theme-text'
                      }`}
                    >
                      {color}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* Right column: Sorting and Products Grid */}
        <div className="lg:col-span-3 space-y-8">
          
          {/* Top Sort Panel */}
          <div className="flex justify-between items-center bg-theme-card border border-theme-border rounded-xl px-6 py-4">
            <span className="text-xs text-theme-muted">
              Showing {filteredProducts.length} items
            </span>
            
            <div className="flex items-center gap-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-theme-muted">Sort By:</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent text-xs font-bold uppercase tracking-wider text-theme-text focus:outline-none cursor-pointer"
              >
                <option className="bg-theme-bg" value="featured">Featured</option>
                <option className="bg-theme-bg" value="low-high">Price: Low to High</option>
                <option className="bg-theme-bg" value="high-low">Price: High to Low</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {filteredProducts.length === 0 ? (
            <div className="py-24 text-center text-theme-muted">
              <p className="text-sm tracking-widest uppercase">No products match the selected filters.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProducts.map((product) => (
                <motion.div 
                  key={product.id}
                  layout
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  onClick={() => onNavigate(`/product/${product.id}`)}
                  className="group relative flex flex-col bg-theme-card rounded-xl overflow-hidden border border-theme-border hover:border-gold/30 transition-all duration-300 cursor-pointer"
                >
                  {/* Image Wrapper */}
                  <div className="relative aspect-[4/5] bg-neutral-900 overflow-hidden">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <span 
                        className="px-6 py-2.5 bg-white text-black text-xs font-semibold tracking-widest uppercase rounded-full transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg"
                      >
                        View Details
                      </span>
                    </div>
                    
                    <span className="absolute top-4 left-4 text-[9px] font-bold uppercase tracking-[0.2em] bg-theme-bg/85 text-theme-text px-3 py-1.5 rounded-full border border-theme-border">
                      {product.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-5 flex flex-col flex-1 justify-between text-left">
                    <div>
                      <h3 className="font-display font-bold text-base text-theme-text mb-2 tracking-wide group-hover:text-gold transition-colors duration-300">
                        {product.name}
                      </h3>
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
                      <div 
                        className="w-10 h-10 rounded-full bg-theme-card border border-theme-border text-theme-text flex items-center justify-center group-hover:bg-gold group-hover:text-black group-hover:border-gold transition-all duration-300"
                      >
                        <Plus className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
