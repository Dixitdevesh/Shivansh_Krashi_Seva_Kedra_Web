import { motion } from 'framer-motion';
import { HiOutlinePhone, HiOutlineLocationMarker, HiOutlineExternalLink } from 'react-icons/hi';

const Location = () => {
  return (
    <section id="location" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-tag">Location</div>
          <h2 className="section-title">Visit Us</h2>
          <p className="text-white/25 text-sm mt-1 mb-8">Find Shivansh Krashi Seva Kendra</p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-5">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="md:col-span-3 glass-card-static p-1.5 overflow-hidden"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!4v1775316934644!6m8!1m7!1sZz94Li_yRHXShLApDG-Ykw!2m2!1d27.30376797399927!2d77.62646135767547!3f146.58654004964072!4f-15.232071217934887!5f0.7820865974627469"
              width="100%"
              height="320"
              style={{ border: 0, borderRadius: '16px' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Shivansh Krashi Seva Kendra Location"
            />
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2 space-y-3"
          >
            <div className="glass-card-static p-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center flex-shrink-0">
                  <HiOutlineLocationMarker className="text-[#00FF9C]/50" size={16} />
                </div>
                <div>
                  <h3 className="text-white font-semibold text-xs mb-1">Address</h3>
                  <p className="text-white/25 text-xs leading-relaxed">
                    Shivansh Krashi Seva Kendra<br />Near Main Market
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card-static p-4">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center flex-shrink-0">
                  <span className="text-sm">🏪</span>
                </div>
                <div>
                  <h3 className="text-white font-semibold text-xs mb-1">Landmark</h3>
                  <p className="text-white/25 text-xs">Near Main Market, easily accessible</p>
                </div>
              </div>
            </div>

            <a href="tel:9927584247" className="btn-primary ripple w-full flex items-center justify-center gap-2 text-sm">
              <HiOutlinePhone size={16} />
              Call — 9927584247
            </a>

            <a
              href="https://www.google.com/maps/dir/?api=1&destination=27.30376797399927,77.62646135767547"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary ripple w-full flex items-center justify-center gap-2 text-sm"
            >
              <HiOutlineExternalLink size={14} />
              Open in Maps
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
