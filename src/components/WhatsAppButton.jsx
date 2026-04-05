import { motion } from 'framer-motion';
import { FaWhatsapp } from 'react-icons/fa';

const WhatsAppButton = () => {
  return (
    <motion.a
      href="https://wa.me/919927584247?text=Hi%20I%20want%20to%20know%20about%20farming%20products%20at%20Shivansh%20Krashi%20Seva%20Kendra"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 2, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-20 md:bottom-6 right-5 z-40 w-12 h-12 rounded-2xl bg-emerald-500/90 flex items-center justify-center shadow-[0_0_24px_rgba(16,185,129,0.25)] hover:shadow-[0_0_32px_rgba(16,185,129,0.4)] transition-shadow duration-300"
      title="Chat on WhatsApp"
    >
      <FaWhatsapp size={22} className="text-white" />
    </motion.a>
  );
};

export default WhatsAppButton;

