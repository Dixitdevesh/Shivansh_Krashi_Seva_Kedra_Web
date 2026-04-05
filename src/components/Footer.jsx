import { GiWheat } from 'react-icons/gi';
import { HiOutlinePhone, HiOutlineLocationMarker } from 'react-icons/hi';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-white/[0.03] bg-[#030303]/50 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00FF9C] to-[#0B3D2E] flex items-center justify-center">
                <GiWheat className="text-[#050505] text-sm" />
              </div>
              <div>
                <p className="text-white font-bold text-sm">Shivansh Krashi Seva Kendra</p>
                <p className="text-white/8 text-[9px] tracking-widest uppercase">AI-Powered Agriculture</p>
              </div>
            </div>
            <p className="text-white/15 text-xs leading-relaxed max-w-xs">
              Your trusted partner for smart farming. Premium products from Bayer, Crystal & Pioneer.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white/30 font-semibold text-xs mb-3 uppercase tracking-wider">Navigation</h4>
            <div className="space-y-1.5">
              {['Products', 'AI Advisor', 'Farming Tips', 'Location', 'Contact'].map((link) => (
                <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="block text-white/15 hover:text-[#00FF9C]/40 transition-colors text-xs">
                  {link}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white/30 font-semibold text-xs mb-3 uppercase tracking-wider">Contact</h4>
            <a href="tel:9927584247" className="flex items-center gap-2 text-white/15 hover:text-[#00FF9C]/40 transition-colors text-xs mb-2">
              <HiOutlinePhone size={12} />
              9927584247
            </a>
            <div className="flex items-start gap-2 text-white/15 text-xs">
              <HiOutlineLocationMarker size={12} className="mt-0.5 flex-shrink-0" />
              <span>Near Main Market</span>
            </div>
            <div className="flex gap-2 mt-3">
              {['Bayer', 'Crystal', 'Pioneer'].map((b) => (
                <span key={b} className="px-2 py-1 rounded-md bg-white/[0.02] border border-white/[0.03] text-white/12 text-[9px]">{b}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/[0.03] pt-5 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-white/10 text-[10px]">© {currentYear} Shivansh Krashi Seva Kendra</p>
          <p className="text-white/6 text-[10px]">AI-Powered Platform</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
