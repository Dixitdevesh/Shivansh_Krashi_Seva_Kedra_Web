import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { farmingTips, tipCategories } from '../data/tips';

const FarmingTips = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const tips = useMemo(() => {
    try {
      const stored = localStorage.getItem('admin_tips');
      if (stored) return JSON.parse(stored);
    } catch {}
    return farmingTips;
  }, []);

  const filteredTips = activeCategory === 'All'
    ? tips
    : tips.filter(tip => tip.category === activeCategory);

  return (
    <section id="tips" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-tag">Knowledge</div>
          <h2 className="section-title">Farming Tips</h2>
          <p className="text-white/25 text-sm mt-1 mb-6">Expert advice to maximize your crop yield</p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-8"
        >
          {tipCategories.map((cat) => (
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
        </motion.div>

        {/* Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredTips.map((tip, i) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              className="glass-card p-5 group"
            >
              <div className="flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 group-hover:border-[rgba(0,255,156,0.12)] transition-all duration-300">
                  {tip.icon}
                </div>
                <div>
                  <span className="inline-block px-2 py-0.5 rounded-md bg-white/[0.03] text-white/20 text-[9px] font-semibold uppercase tracking-wider mb-1.5">
                    {tip.category}
                  </span>
                  <h3 className="text-white font-semibold text-sm mb-1.5 group-hover:text-[#00FF9C]/70 transition-colors duration-300 leading-snug">
                    {tip.title}
                  </h3>
                  <p className="text-white/20 text-xs leading-relaxed">
                    {tip.content}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FarmingTips;
