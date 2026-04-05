import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { HiOutlineHome, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineSparkles } from 'react-icons/hi';
import { GiWheat } from 'react-icons/gi';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const isAdmin = location.pathname.includes('admin');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (isAdmin) return null;

  const navLinks = ['Home', 'AI Advisor', 'Products', 'Tips', 'Location', 'Contact'];

  return (
    <>
      {/* Desktop */}
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-[#050505]/85 backdrop-blur-2xl border-b border-[#00FF9C]/[0.04] shadow-[0_4px_30px_rgba(0,0,0,0.4)]'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00FF9C] to-[#0B3D2E] flex items-center justify-center shadow-[0_0_15px_rgba(0,255,156,0.1)] group-hover:shadow-[0_0_25px_rgba(0,255,156,0.2)] transition-shadow">
                <GiWheat className="text-[#050505] text-sm" />
              </div>
              <div>
                <p className="text-white font-bold text-sm tracking-tight">Shivansh</p>
                <p className="text-[#00FF9C]/25 text-[8px] tracking-[0.15em] uppercase font-semibold">Krashi Seva</p>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const id = link === 'AI Advisor' ? 'ai-assistant' : link.toLowerCase().replace(' ', '-');
                return (
                  <a key={link}
                    href={`#${id}`}
                    className="relative px-3.5 py-2 rounded-xl text-white/30 text-[13px] font-medium hover:text-[#00FF9C]/70 hover:bg-[#00FF9C]/[0.04] transition-all duration-300">
                    {link}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Bottom Nav */}
      <div className="mobile-bottom-nav md:hidden">
        <div className="flex items-center justify-around px-4">
          {[
            { icon: HiOutlineHome, label: 'Home', action: () => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' }) },
            { icon: HiOutlineSparkles, label: 'AI', action: () => document.getElementById('ai-assistant')?.scrollIntoView({ behavior: 'smooth' }), accent: true },
            { icon: HiOutlinePhone, label: 'Call', action: () => window.location.href = 'tel:9927584247' },
            { icon: HiOutlineLocationMarker, label: 'Map', action: () => document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' }) },
          ].map((item, i) => (
            <button key={i} onClick={item.action}
              className={`flex flex-col items-center gap-0.5 px-4 py-1.5 rounded-xl transition-all duration-300 ${
                item.accent
                  ? 'text-[#00FF9C] bg-[#00FF9C]/[0.06]'
                  : 'text-white/20 hover:text-[#00FF9C]/50'
              }`}>
              <item.icon size={20} />
              <span className="text-[9px] font-semibold">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;
