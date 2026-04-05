import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { HiOutlineSparkles, HiOutlineMicrophone, HiOutlineLightningBolt } from 'react-icons/hi';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [typingDone, setTypingDone] = useState(false);
  const fullText = 'How to increase wheat yield this season?';

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i));
        i++;
      } else {
        setTypingDone(true);
        clearInterval(interval);
        setTimeout(() => { setTypingDone(false); i = 0; setTypedText(''); }, 4000);
      }
    }, 60);
    return () => clearInterval(interval);
  }, [typingDone]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center px-4 sm:px-6 lg:px-8 pt-20 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8 }}
              className="text-[2.5rem] sm:text-[3.2rem] lg:text-[3.8rem] font-extrabold leading-[1.05] mb-5 tracking-tight"
            >
              <span className="text-white/90">Smart Farming</span>
              <br />
              <span className="text-[#00FF9C]">
                Starts Here
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-white/35 text-[15px] sm:text-base max-w-[440px] mb-6 leading-[1.7] font-light"
            >
              Get expert AI-powered advice, discover premium products, and grow better.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="flex items-center gap-2 mb-8"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#00FF9C]/50 animate-pulse" />
              <span className="text-white/20 text-[11px] font-medium">
                Authorized products from Bayer, Crystal & Pioneer
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <button
                onClick={() => scrollTo('ai-assistant')}
                className="group relative px-8 py-4 bg-gradient-to-r from-[#00FF9C] to-[#00cc7d] rounded-2xl text-[#050505] font-bold text-sm flex items-center gap-2.5 hover:shadow-[0_0_40px_rgba(0,255,156,0.25)] transition-all duration-300 hover:scale-[1.03] active:scale-[0.97]"
              >
                <HiOutlineSparkles size={18} />
                Ask AI
              </button>
              <button
                onClick={() => scrollTo('products')}
                className="px-7 py-4 rounded-2xl bg-[#00FF9C]/[0.06] backdrop-blur-md border border-[#00FF9C]/10 text-white/70 font-semibold text-sm hover:text-white hover:border-[#00FF9C]/25 hover:bg-[#00FF9C]/[0.1] transition-all duration-300 hover:scale-[1.03]"
              >
                Explore Products
              </button>
              <button
                onClick={() => scrollTo('location')}
                className="px-5 py-4 rounded-2xl border border-white/[0.05] text-white/30 font-medium text-sm hover:text-white/50 hover:border-[#00FF9C]/15 transition-all duration-300 hidden sm:flex items-center gap-1.5"
              >
                <HiOutlineLightningBolt size={14} />
                Get Directions
              </button>
            </motion.div>

            {/* Owner */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.65 }}
              className="text-white/15 text-[11px] font-medium"
            >
              Managed by <span className="text-white/25">Suresh Chand Sharma</span>
            </motion.p>
          </motion.div>

          {/* RIGHT — AI Chat Card */}
          <motion.div
            initial={{ opacity: 0, x: 40, y: 20 }}
            animate={{ opacity: 1, x: 0, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:flex items-center justify-center"
          >
            <motion.div
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
              className="relative w-full max-w-[420px]"
            >
              <div className="interactive-card p-6 shadow-[0_25px_60px_rgba(0,0,0,0.5)]">
                <div className="relative z-10">
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-5 pb-4 border-b border-white/[0.04]">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#00FF9C] to-[#0B3D2E] flex items-center justify-center shadow-[0_0_20px_rgba(0,255,156,0.15)]">
                      <HiOutlineSparkles className="text-[#050505]" size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-white font-bold text-sm">Krashi AI</p>
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#00FF9C] animate-pulse" />
                        <span className="text-white/20 text-[10px] font-medium">Online</span>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="space-y-3.5 mb-5">
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.0 }}
                      className="ml-auto max-w-[80%]"
                    >
                      <div className="bg-gradient-to-r from-[#00FF9C]/10 to-[#00FF9C]/[0.03] border border-[#00FF9C]/10 rounded-2xl rounded-br-md px-4 py-3">
                        <p className="text-[12px] text-white/60">Best fertilizer for wheat? 🌾</p>
                      </div>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1.4 }}
                      className="max-w-[92%]"
                    >
                      <div className="bg-white/[0.025] border border-white/[0.04] rounded-2xl rounded-bl-md px-4 py-3">
                        <p className="text-[12px] text-white/50 leading-[1.65]">
                          For wheat, use <span className="text-[#00FF9C] font-semibold">Crystal DAP</span> at sowing + <span className="text-[#00FF9C] font-semibold">NPK 19:19:19</span> at 30 days.
                          <br /><span className="text-white/20">All available at our store! 📞</span>
                        </p>
                      </div>
                    </motion.div>
                  </div>

                  {/* Input */}
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-white/[0.02] border border-white/[0.04] rounded-xl px-4 py-2.5 flex items-center">
                      <span className="text-white/15 text-[11px]">
                        {typedText}<span className="inline-block w-[1px] h-3.5 bg-[#00FF9C]/40 ml-0.5 animate-pulse" />
                      </span>
                    </div>
                    <button className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.04] flex items-center justify-center text-white/15 hover:text-[#00FF9C]/40 transition-colors">
                      <HiOutlineMicrophone size={13} />
                    </button>
                  </div>

                  {/* Quick Tags */}
                  <div className="flex gap-1.5 mt-3">
                    {['🌾 Wheat', '🐛 Pest', '🌱 Tips', '🧪 Soil'].map((tag, i) => (
                      <motion.span
                        key={i}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.8 + i * 0.1 }}
                        className="px-2.5 py-1 rounded-lg bg-white/[0.02] border border-white/[0.03] text-white/15 text-[9px] font-medium hover:text-[#00FF9C]/30 hover:border-[#00FF9C]/10 transition-all cursor-pointer"
                      >
                        {tag}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
