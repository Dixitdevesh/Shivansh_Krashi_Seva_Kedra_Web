import { useState, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineFilter, HiCheckCircle, HiXCircle, HiOutlineChevronLeft, HiOutlineChevronRight } from 'react-icons/hi';
import { products as defaultProducts, categories, crops } from '../data/products';

const brandAccents = {
  Pioneer: { bg: 'from-amber-500/10 to-amber-700/5', border: 'border-amber-500/10', text: 'text-amber-400/70' },
  Crystal: { bg: 'from-cyan-500/10 to-cyan-700/5', border: 'border-cyan-500/10', text: 'text-cyan-400/70' },
  Bayer: { bg: 'from-blue-500/10 to-blue-700/5', border: 'border-blue-500/10', text: 'text-blue-400/70' },
  Generic: { bg: 'from-white/5 to-white/2', border: 'border-white/6', text: 'text-white/40' },
};

const categoryEmojis = { Seeds: '🌱', Fertilizers: '🧪', Pesticides: '🛡️', Tools: '🔧' };

const Products = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCrop, setSelectedCrop] = useState('');
  const scrollRef = useRef(null);

  const products = useMemo(() => {
    try {
      const stored = localStorage.getItem('admin_products');
      if (stored) return JSON.parse(stored);
    } catch {}
    return defaultProducts;
  }, []);

  const filteredProducts = useMemo(() => {
    let filtered = products;
    if (activeCategory !== 'All') filtered = filtered.filter(p => p.category === activeCategory);
    if (selectedCrop) {
      const cropName = selectedCrop.split(' (')[0].toLowerCase();
      filtered = filtered.filter(p => p.crops?.some(c => c.toLowerCase().includes(cropName)));
    }
    return filtered;
  }, [products, activeCategory, selectedCrop]);

  const scroll = (dir) => {
    if (scrollRef.current) scrollRef.current.scrollBy({ left: dir * 320, behavior: 'smooth' });
  };

  return (
    <section id="products" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-tag">Products</div>
          <div className="flex items-end justify-between mb-2">
            <div>
              <h2 className="section-title">Premium Products</h2>
              <p className="text-white/25 text-sm mt-1">Seeds, fertilizers & pesticides from trusted brands</p>
            </div>
            <div className="hidden sm:flex items-center gap-2">
              <button onClick={() => scroll(-1)} className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center text-white/25 hover:text-white/50 hover:border-[#00FF9C]/15 transition-all">
                <HiOutlineChevronLeft size={16} />
              </button>
              <button onClick={() => scroll(1)} className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center text-white/25 hover:text-white/50 hover:border-[#00FF9C]/15 transition-all">
                <HiOutlineChevronRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap items-center gap-2 mt-6 mb-6"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all duration-300 ripple ${
                activeCategory === cat
                  ? 'bg-[#00FF9C] text-[#050505] shadow-[0_0_15px_rgba(0,255,156,0.15)]'
                  : 'bg-white/[0.03] text-white/35 border border-white/[0.05] hover:border-white/[0.1] hover:text-white/50'
              }`}
            >
              {cat}
            </button>
          ))}

          <div className="flex items-center gap-2 ml-auto">
            <HiOutlineFilter className="text-white/15" size={14} />
            <select
              value={selectedCrop}
              onChange={(e) => setSelectedCrop(e.target.value)}
              className="bg-white/[0.03] border border-white/[0.05] rounded-xl px-3 py-2 text-white/40 text-xs font-medium cursor-pointer outline-none transition-all hover:border-white/[0.1]"
            >
              <option value="" className="bg-[#0a0a0a]">Filter by crop</option>
              {crops.map((crop) => (
                <option key={crop} value={crop} className="bg-[#0a0a0a]">{crop}</option>
              ))}
            </select>
            {selectedCrop && (
              <button onClick={() => setSelectedCrop('')} className="text-white/20 hover:text-white/40 text-xs transition-colors">Clear</button>
            )}
          </div>
        </motion.div>

        {/* Products */}
        <div ref={scrollRef} className="scroll-container flex gap-4 pb-4">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, i) => {
              const accent = brandAccents[product.brand] || brandAccents.Generic;
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ duration: 0.35, delay: i * 0.04 }}
                  className={`scroll-item w-[280px] sm:w-[300px] glass-card overflow-hidden tilt-card border ${accent.border}`}
                >
                  <div className={`h-40 bg-gradient-to-br ${accent.bg} relative overflow-hidden flex items-center justify-center`}>
                    {product.imageUrl ? (
                      <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-5xl opacity-20">{categoryEmojis[product.category] || '📦'}</span>
                    )}
                    <div className={`absolute top-2.5 right-2.5 px-2.5 py-1 rounded-lg bg-[#050505]/70 backdrop-blur-md text-[10px] font-semibold ${accent.text}`}>
                      {product.brand}
                    </div>
                    <div className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded-md bg-[#050505]/50 backdrop-blur-md text-white/35 text-[9px] font-medium uppercase tracking-wider">
                      {product.category}
                    </div>
                  </div>

                  <div className="p-4">
                    <h3 className="text-white font-semibold text-sm mb-1 leading-snug">{product.name}</h3>
                    <p className="text-white/20 text-xs mb-3 line-clamp-2 leading-relaxed">{product.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-[#00FF9C] font-bold text-base">{product.price}</span>
                      <span className={`flex items-center gap-1 text-[10px] font-medium ${product.available ? 'text-emerald-400/60' : 'text-red-400/60'}`}>
                        {product.available ? <HiCheckCircle size={13} /> : <HiXCircle size={13} />}
                        {product.available ? 'In Stock' : 'Out'}
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-white/20 text-sm">No products found. Try a different filter.</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
