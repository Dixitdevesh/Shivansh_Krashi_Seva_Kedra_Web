import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { HiOutlineLockClosed, HiOutlineUser, HiOutlineEye, HiOutlineEyeOff } from 'react-icons/hi';
import { GiWheat } from 'react-icons/gi';

const AdminLogin = () => {
  const { login } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const result = await login(username, password);
    if (!result.success) setError(result.error);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-[#030303] relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,255,156,0.03)_0%,transparent_70%)]" />

      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glass-card-static p-7 w-full max-w-sm relative z-10"
      >
        <div className="flex justify-center mb-5">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#00FF9C] to-[#0B3D2E] flex items-center justify-center shadow-[0_0_30px_rgba(0,255,156,0.2)]">
            <GiWheat className="text-[#050505] text-2xl" />
          </div>
        </div>

        <h1 className="text-white text-xl font-bold text-center mb-0.5">Admin Panel</h1>
        <p className="text-white/20 text-xs text-center mb-7">Shivansh Krashi Seva Kendra</p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative">
            <HiOutlineUser className="absolute left-4 top-1/2 -translate-y-1/2 text-white/15" size={18} />
            <input type="text" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)}
              className="glass-input pl-11 text-sm" required autoComplete="username" />
          </div>

          <div className="relative">
            <HiOutlineLockClosed className="absolute left-4 top-1/2 -translate-y-1/2 text-white/15" size={18} />
            <input type={showPassword ? 'text' : 'password'} placeholder="Password" value={password}
              onChange={(e) => setPassword(e.target.value)} className="glass-input pl-11 pr-10 text-sm" required autoComplete="current-password" />
            <button type="button" onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-white/15 hover:text-white/30 transition-colors">
              {showPassword ? <HiOutlineEyeOff size={15} /> : <HiOutlineEye size={15} />}
            </button>
          </div>

          {error && (
            <motion.p initial={{ opacity: 0, y: -5 }} animate={{ opacity: 1, y: 0 }}
              className="text-red-400/70 text-xs text-center bg-red-400/5 rounded-lg py-1.5">{error}</motion.p>
          )}

          <button type="submit" disabled={loading} className="btn-primary ripple w-full text-center text-sm disabled:opacity-40">
            {loading ? 'Authenticating...' : 'Login'}
          </button>
        </form>

        <p className="text-white/10 text-[10px] text-center mt-5">🔒 Secure Access Only</p>
      </motion.div>
    </div>
  );
};

export default AdminLogin;

