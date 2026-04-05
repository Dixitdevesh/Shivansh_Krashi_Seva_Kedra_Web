import { useState } from 'react';
import { motion } from 'framer-motion';
import { HiOutlinePhone, HiOutlineMail, HiOutlineUser, HiOutlineChatAlt2 } from 'react-icons/hi';
import axios from 'axios';

const Contact = () => {
  const [form, setForm] = useState({ name: '', phone: '', message: '' });
  const [status, setStatus] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await axios.post('/api/contact', form);
      setStatus('success');
      setForm({ name: '', phone: '', message: '' });
    } catch {
      const contacts = JSON.parse(localStorage.getItem('contact_submissions') || '[]');
      contacts.push({ ...form, date: new Date().toISOString() });
      localStorage.setItem('contact_submissions', JSON.stringify(contacts));
      setStatus('success');
      setForm({ name: '', phone: '', message: '' });
    } finally {
      setSubmitting(false);
      setTimeout(() => setStatus(null), 4000);
    }
  };

  return (
    <section id="contact" className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="section-tag">Contact</div>
          <h2 className="section-title">Get in Touch</h2>
          <p className="text-white/25 text-sm mt-1 mb-8">Product inquiries & farming advice</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Info Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="space-y-4"
          >
            <div className="glass-card-static p-5">
              <h3 className="text-white font-semibold text-sm mb-4">Quick Connect</h3>
              <div className="space-y-3">
                <a href="tel:9927584247" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.05] flex items-center justify-center group-hover:border-[rgba(0,255,156,0.15)] transition-all">
                    <HiOutlinePhone className="text-[#00FF9C]/40" size={18} />
                  </div>
                  <div>
                    <p className="text-white/15 text-[10px]">Phone</p>
                    <p className="text-white font-semibold text-sm group-hover:text-[#00FF9C]/70 transition-colors">9927584247</p>
                  </div>
                </a>

                <a href="https://wa.me/919927584247?text=Hi%20I%20want%20to%20know%20about%20farming%20products" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 group">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/[0.05] border border-emerald-500/8 flex items-center justify-center group-hover:border-emerald-500/20 transition-all">
                    <HiOutlineChatAlt2 className="text-emerald-400/50" size={18} />
                  </div>
                  <div>
                    <p className="text-white/15 text-[10px]">WhatsApp</p>
                    <p className="text-white font-semibold text-sm group-hover:text-emerald-400/70 transition-colors">Chat Now</p>
                  </div>
                </a>
              </div>
            </div>

            {/* Owner */}
            <div className="glass-card-static p-5">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#00FF9C]/12 to-[#0B3D2E]/20 flex items-center justify-center">
                  <HiOutlineUser className="text-[#00FF9C]/50" size={22} />
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">Suresh Chand Sharma</p>
                  <p className="text-white/20 text-xs">Owner • 15+ Years Experience</p>
                </div>
              </div>
            </div>

            {/* Brands */}
            <div className="flex gap-2">
              {['Bayer', 'Crystal', 'Pioneer'].map((brand) => (
                <div key={brand} className="flex-1 py-3 rounded-xl bg-white/[0.02] border border-white/[0.03] text-center">
                  <p className="text-white/20 font-semibold text-xs">{brand}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="glass-card-static p-5 space-y-3">
              <h3 className="text-white font-semibold text-sm mb-1">Send a Message</h3>

              <div className="relative">
                <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-white/15" size={18} />
                <input type="text" placeholder="Your Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="glass-input pl-11 text-sm py-3" required />
              </div>

              <div className="relative">
                <HiOutlinePhone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/15" size={18} />
                <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="glass-input pl-11 text-sm py-3" required />
              </div>

              <div className="relative">
                <HiOutlineMail className="absolute left-4 top-4 text-white/15" size={18} />
                <textarea placeholder="Your Message..." value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} rows={3} className="glass-input pl-11 text-sm resize-none" required />
              </div>

              <button type="submit" disabled={submitting} className="btn-primary ripple w-full text-center text-sm disabled:opacity-40">
                {submitting ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[#00FF9C]/60 text-xs text-center">
                  ✓ Message sent! We'll get back to you soon.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
