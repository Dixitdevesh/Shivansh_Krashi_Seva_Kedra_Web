import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';
import { products as defaultProducts } from '../data/products';
import { farmingTips as defaultTips } from '../data/tips';
import {
  HiOutlineLogout, HiOutlineCube, HiOutlineLightBulb, HiOutlineUserGroup,
  HiOutlineMail, HiOutlinePlus, HiOutlineTrash, HiOutlinePencil,
  HiOutlineHome, HiOutlineX, HiOutlineCheck, HiOutlineEye, HiOutlineEyeOff,
  HiOutlinePhotograph
} from 'react-icons/hi';
import { GiWheat } from 'react-icons/gi';

const tabs = [
  { id: 'products', label: 'Products', icon: HiOutlineCube },
  { id: 'tips', label: 'Tips', icon: HiOutlineLightBulb },
  { id: 'contacts', label: 'Messages', icon: HiOutlineMail },
  { id: 'admins', label: 'Admins', icon: HiOutlineUserGroup },
];

const AdminDashboard = () => {
  const { admin, logout, admins, createAdmin, deleteAdmin, isSuperAdmin } = useAuth();
  const [activeTab, setActiveTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [tips, setTips] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [showProductModal, setShowProductModal] = useState(false);
  const [showTipModal, setShowTipModal] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingTip, setEditingTip] = useState(null);

  useEffect(() => {
    try { setProducts(JSON.parse(localStorage.getItem('admin_products')) || defaultProducts); } catch { setProducts(defaultProducts); }
    try { setTips(JSON.parse(localStorage.getItem('admin_tips')) || defaultTips); } catch { setTips(defaultTips); }
    try { setContacts(JSON.parse(localStorage.getItem('contact_submissions')) || []); } catch { setContacts([]); }
  }, []);

  const saveProducts = (u) => { setProducts(u); localStorage.setItem('admin_products', JSON.stringify(u)); };
  const saveTips = (u) => { setTips(u); localStorage.setItem('admin_tips', JSON.stringify(u)); };
  const deleteProduct = (id) => saveProducts(products.filter(p => p.id !== id));
  const deleteTip = (id) => saveTips(tips.filter(t => t.id !== id));
  const toggleStock = (id) => saveProducts(products.map(p => p.id === id ? { ...p, available: !p.available } : p));

  return (
    <div className="min-h-screen bg-[#030303] flex">
      {/* Sidebar */}
      <div className="admin-sidebar w-56 min-h-screen p-4 hidden md:flex flex-col">
        <div className="flex items-center gap-2.5 mb-8 px-1">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#00dcff] to-[#0a2a4a] flex items-center justify-center">
            <GiWheat className="text-[#030303] text-sm" />
          </div>
          <div>
            <p className="text-white font-bold text-xs">Admin Panel</p>
            <p className="text-white/15 text-[9px]">{admin?.username}</p>
          </div>
        </div>

        <nav className="space-y-0.5 flex-1">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-medium transition-all ${
                activeTab === tab.id ? 'bg-white/[0.06] text-[#00dcff]' : 'text-white/30 hover:text-white/50 hover:bg-white/[0.02]'
              }`}>
              <tab.icon size={15} />
              {tab.label}
            </button>
          ))}
        </nav>

        <div className="space-y-1 pt-4 border-t border-white/[0.03]">
          <Link to="/" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs text-white/20 hover:text-white/40 transition-colors">
            <HiOutlineHome size={15} /> View Site
          </Link>
          <button onClick={logout} className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs text-red-400/40 hover:text-red-400/70 transition-all">
            <HiOutlineLogout size={15} /> Logout
          </button>
        </div>
      </div>

      {/* Mobile Header */}
      <div className="md:hidden fixed top-0 left-0 right-0 z-50 bg-[#030303]/90 backdrop-blur-2xl border-b border-white/[0.04] px-4 py-3">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#00dcff] to-[#0a2a4a] flex items-center justify-center">
              <GiWheat className="text-[#030303] text-xs" />
            </div>
            <span className="text-white font-bold text-xs">Admin</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/" className="text-white/20 text-[10px]">Site</Link>
            <button onClick={logout} className="text-red-400/40 text-[10px]">Logout</button>
          </div>
        </div>
        <div className="flex gap-1 overflow-x-auto">
          {tabs.map((tab) => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-[10px] font-medium whitespace-nowrap transition-all ${
                activeTab === tab.id ? 'bg-white/[0.06] text-[#00dcff]' : 'text-white/25'
              }`}>
              <tab.icon size={12} /> {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main */}
      <div className="flex-1 p-4 md:p-6 mt-20 md:mt-0 overflow-y-auto">

        {/* PRODUCTS */}
        {activeTab === 'products' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-white text-lg font-bold">Products</h2>
                <p className="text-white/20 text-xs">{products.length} items</p>
              </div>
              <button onClick={() => { setEditingProduct(null); setShowProductModal(true); }} className="btn-secondary ripple flex items-center gap-1.5 text-xs py-2 px-4">
                <HiOutlinePlus size={14} /> Add Product
              </button>
            </div>
            <div className="grid gap-2">
              {products.map((p) => (
                <div key={p.id} className="admin-card flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  {/* Product Image Thumbnail */}
                  <div className="w-11 h-11 rounded-xl overflow-hidden bg-white/[0.04] border border-white/[0.06] flex items-center justify-center flex-shrink-0">
                    {p.imageUrl ? (
                      <img src={p.imageUrl} alt={p.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-lg">{p.category === 'Seeds' ? '🌱' : p.category === 'Fertilizers' ? '🧪' : p.category === 'Pesticides' ? '🛡️' : '🔧'}</span>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-xs truncate">{p.name}</p>
                    <p className="text-white/20 text-[10px]">{p.brand} • {p.category} • {p.price}</p>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button onClick={() => toggleStock(p.id)}
                      className={`px-2.5 py-1 rounded-lg text-[10px] font-medium transition-all ${
                        p.available ? 'bg-emerald-500/10 text-emerald-400/70 border border-emerald-500/15' : 'bg-red-500/10 text-red-400/70 border border-red-500/15'
                      }`}>
                      {p.available ? 'In Stock' : 'Out'}
                    </button>
                    <button onClick={() => { setEditingProduct(p); setShowProductModal(true); }}
                      className="p-1.5 rounded-lg bg-white/[0.03] text-white/25 hover:text-[#00dcff]/60 transition-colors">
                      <HiOutlinePencil size={13} />
                    </button>
                    <button onClick={() => deleteProduct(p.id)}
                      className="p-1.5 rounded-lg bg-white/[0.03] text-white/25 hover:text-red-400/60 transition-colors">
                      <HiOutlineTrash size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TIPS */}
        {activeTab === 'tips' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-white text-lg font-bold">Farming Tips</h2>
                <p className="text-white/20 text-xs">{tips.length} tips</p>
              </div>
              <button onClick={() => { setEditingTip(null); setShowTipModal(true); }} className="btn-secondary ripple flex items-center gap-1.5 text-xs py-2 px-4">
                <HiOutlinePlus size={14} /> Add Tip
              </button>
            </div>
            <div className="grid gap-2">
              {tips.map((t) => (
                <div key={t.id} className="admin-card flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-white/[0.04] flex items-center justify-center text-lg flex-shrink-0">{t.icon}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-white font-semibold text-xs">{t.title}</p>
                    <p className="text-white/20 text-[10px] mt-0.5 line-clamp-1">{t.content}</p>
                    <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-white/[0.04] text-white/20 text-[8px]">{t.category}</span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button onClick={() => { setEditingTip(t); setShowTipModal(true); }}
                      className="p-1.5 rounded-lg bg-white/[0.03] text-white/25 hover:text-[#00dcff]/60 transition-colors">
                      <HiOutlinePencil size={13} />
                    </button>
                    <button onClick={() => deleteTip(t.id)}
                      className="p-1.5 rounded-lg bg-white/[0.03] text-white/25 hover:text-red-400/60 transition-colors">
                      <HiOutlineTrash size={13} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* CONTACTS */}
        {activeTab === 'contacts' && (
          <div>
            <h2 className="text-white text-lg font-bold mb-1">Messages</h2>
            <p className="text-white/20 text-xs mb-5">{contacts.length} received</p>
            {contacts.length === 0 ? (
              <div className="admin-card text-center py-12">
                <HiOutlineMail className="text-white/10 mx-auto mb-2" size={32} />
                <p className="text-white/15 text-xs">No messages yet</p>
              </div>
            ) : (
              <div className="grid gap-2">
                {contacts.map((c, i) => (
                  <div key={i} className="admin-card">
                    <div className="flex items-start justify-between mb-1.5">
                      <div>
                        <p className="text-white font-semibold text-xs">{c.name}</p>
                        <p className="text-[#00dcff]/30 text-[10px]">{c.phone}</p>
                      </div>
                      <p className="text-white/10 text-[10px]">{new Date(c.date).toLocaleDateString()}</p>
                    </div>
                    <p className="text-white/30 text-xs">{c.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ADMINS */}
        {activeTab === 'admins' && (
          <div>
            <div className="flex items-center justify-between mb-5">
              <div>
                <h2 className="text-white text-lg font-bold">Admin Users</h2>
                <p className="text-white/20 text-xs">{admins.length} administrators</p>
              </div>
              {isSuperAdmin && (
                <button onClick={() => setShowAdminModal(true)} className="btn-secondary ripple flex items-center gap-1.5 text-xs py-2 px-4">
                  <HiOutlinePlus size={14} /> Add Admin
                </button>
              )}
            </div>
            <div className="grid gap-2">
              {admins.map((a) => (
                <div key={a.id} className="admin-card flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#00dcff]/10 to-[#0a2a4a]/20 flex items-center justify-center">
                    <HiOutlineUserGroup className="text-[#00dcff]/40" size={14} />
                  </div>
                  <div className="flex-1">
                    <p className="text-white font-semibold text-xs">{a.username}</p>
                    <p className="text-white/20 text-[10px]">{a.role === 'superadmin' ? '👑 Super Admin' : '🔑 Admin'}</p>
                  </div>
                  {isSuperAdmin && a.id !== admin.id && (
                    <button onClick={() => deleteAdmin(a.id)} className="p-1.5 rounded-lg bg-white/[0.03] text-white/25 hover:text-red-400/60 transition-colors">
                      <HiOutlineTrash size={13} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Modals */}
      <AnimatePresence>
        {showProductModal && (
          <ProductModal product={editingProduct} onClose={() => setShowProductModal(false)}
            onSave={(p) => { if (editingProduct) { saveProducts(products.map(x => x.id === p.id ? p : x)); } else { saveProducts([...products, { ...p, id: Date.now() }]); } setShowProductModal(false); }} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showTipModal && (
          <TipModal tip={editingTip} onClose={() => setShowTipModal(false)}
            onSave={(t) => { if (editingTip) { saveTips(tips.map(x => x.id === t.id ? t : x)); } else { saveTips([...tips, { ...t, id: Date.now() }]); } setShowTipModal(false); }} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showAdminModal && <AdminModal onClose={() => setShowAdminModal(false)} onCreate={createAdmin} />}
      </AnimatePresence>
    </div>
  );
};

/* =========== PRODUCT MODAL (WITH IMAGE MANAGEMENT) =========== */
const ProductModal = ({ product, onClose, onSave }) => {
  const [form, setForm] = useState(product || {
    name: '', brand: 'Generic', category: 'Seeds', description: '', price: '', available: true, crops: [], imageUrl: ''
  });
  const [cropInput, setCropInput] = useState(product?.crops?.join(', ') || '');
  const [imagePreview, setImagePreview] = useState(product?.imageUrl || '');
  const [imageMode, setImageMode] = useState('url'); // 'url' or 'upload'

  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result;
      setImagePreview(base64);
      setForm({ ...form, imageUrl: base64 });
    };
    reader.readAsDataURL(file);
  };

  const handleImageUrl = (url) => {
    setImagePreview(url);
    setForm({ ...form, imageUrl: url });
  };

  const handleSave = () => {
    const cropsArray = cropInput.split(',').map(c => c.trim()).filter(Boolean);
    onSave({ ...form, crops: cropsArray });
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md" onClick={onClose}>
      <motion.div initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 20 }}
        onClick={(e) => e.stopPropagation()} className="glass-card-static p-5 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white text-base font-bold">{product ? 'Edit Product' : 'Add Product'}</h3>
          <button onClick={onClose} className="text-white/20 hover:text-white/40"><HiOutlineX size={18} /></button>
        </div>

        <div className="space-y-3">
          {/* Image Management */}
          <div>
            <label className="text-white/30 text-[10px] font-semibold uppercase tracking-wider mb-2 block">Product Image</label>
            
            {/* Image Preview */}
            {imagePreview && (
              <div className="relative mb-3 rounded-xl overflow-hidden border border-white/[0.06] h-40">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                <button onClick={() => { setImagePreview(''); setForm({ ...form, imageUrl: '' }); }}
                  className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-black/60 flex items-center justify-center text-white/60 hover:text-white">
                  <HiOutlineX size={14} />
                </button>
              </div>
            )}

            {/* Image Mode Toggle */}
            <div className="flex gap-1.5 mb-2">
              <button onClick={() => setImageMode('url')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${imageMode === 'url' ? 'bg-white/[0.08] text-[#00dcff]' : 'bg-white/[0.02] text-white/25'}`}>
                Image URL
              </button>
              <button onClick={() => setImageMode('upload')}
                className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${imageMode === 'upload' ? 'bg-white/[0.08] text-[#00dcff]' : 'bg-white/[0.02] text-white/25'}`}>
                Upload File
              </button>
            </div>

            {imageMode === 'url' ? (
              <input type="text" placeholder="Paste image URL (https://...)" value={form.imageUrl || ''}
                onChange={(e) => handleImageUrl(e.target.value)} className="glass-input text-xs" />
            ) : (
              <label className="flex flex-col items-center justify-center h-24 rounded-xl border border-dashed border-white/[0.08] bg-white/[0.02] cursor-pointer hover:border-[rgba(0,255,156,0.2)] transition-colors">
                <HiOutlinePhotograph className="text-white/15 mb-1" size={24} />
                <span className="text-white/20 text-[10px]">Click to upload image</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              </label>
            )}
          </div>

          <input type="text" placeholder="Product Name" value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} className="glass-input text-sm" />

          <div className="grid grid-cols-2 gap-2">
            <select value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} className="glass-input text-sm">
              <option value="Pioneer" className="bg-[#0a2a4a]">Pioneer</option>
              <option value="Crystal" className="bg-[#0a2a4a]">Crystal</option>
              <option value="Bayer" className="bg-[#0a2a4a]">Bayer</option>
              <option value="Generic" className="bg-[#0a2a4a]">Generic</option>
            </select>
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="glass-input text-sm">
              <option value="Seeds" className="bg-[#0a2a4a]">Seeds</option>
              <option value="Fertilizers" className="bg-[#0a2a4a]">Fertilizers</option>
              <option value="Pesticides" className="bg-[#0a2a4a]">Pesticides</option>
              <option value="Tools" className="bg-[#0a2a4a]">Tools</option>
            </select>
          </div>

          <textarea placeholder="Description" value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })} className="glass-input text-sm resize-none" rows={2} />

          <input type="text" placeholder="Price (e.g. ₹1,200/kg)" value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })} className="glass-input text-sm" />

          <input type="text" placeholder="Crops (comma separated)" value={cropInput}
            onChange={(e) => setCropInput(e.target.value)} className="glass-input text-sm" />

          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.available} onChange={(e) => setForm({ ...form, available: e.target.checked })} className="w-4 h-4 rounded accent-[#00dcff]" />
            <span className="text-white/40 text-xs">In Stock</span>
          </label>

          <button onClick={handleSave} className="btn-primary ripple w-full text-center text-sm">
            {product ? 'Update Product' : 'Add Product'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* =========== TIP MODAL =========== */
const TipModal = ({ tip, onClose, onSave }) => {
  const [form, setForm] = useState(tip || { title: '', category: 'Seasonal', content: '', icon: '🌾' });

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md" onClick={onClose}>
      <motion.div initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 20 }}
        onClick={(e) => e.stopPropagation()} className="glass-card-static p-5 w-full max-w-lg">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white text-base font-bold">{tip ? 'Edit Tip' : 'Add Tip'}</h3>
          <button onClick={onClose} className="text-white/20 hover:text-white/40"><HiOutlineX size={18} /></button>
        </div>
        <div className="space-y-3">
          <input type="text" placeholder="Tip Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="glass-input text-sm" />
          <div className="grid grid-cols-2 gap-2">
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="glass-input text-sm">
              <option value="Seasonal" className="bg-[#0a2a4a]">Seasonal</option>
              <option value="Fertilizer" className="bg-[#0a2a4a]">Fertilizer</option>
              <option value="Pest Control" className="bg-[#0a2a4a]">Pest Control</option>
            </select>
            <input type="text" placeholder="Icon emoji" value={form.icon} onChange={(e) => setForm({ ...form, icon: e.target.value })} className="glass-input text-sm text-center text-xl" />
          </div>
          <textarea placeholder="Tip content..." value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} className="glass-input text-sm resize-none" rows={3} />
          <button onClick={() => onSave(form)} className="btn-primary ripple w-full text-center text-sm">
            {tip ? 'Update Tip' : 'Add Tip'}
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

/* =========== ADMIN MODAL =========== */
const AdminModal = ({ onClose, onCreate }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPw, setShowPw] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleCreate = async () => {
    if (!username || !password) { setError('Both fields required'); return; }
    if (password.length < 6) { setError('Password must be 6+ characters'); return; }
    const result = await onCreate(username, password);
    if (result.success) { setSuccess(true); setTimeout(onClose, 1500); } else { setError(result.error); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md" onClick={onClose}>
      <motion.div initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 20 }}
        onClick={(e) => e.stopPropagation()} className="glass-card-static p-5 w-full max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-white text-base font-bold">Create Admin</h3>
          <button onClick={onClose} className="text-white/20 hover:text-white/40"><HiOutlineX size={18} /></button>
        </div>
        {success ? (
          <div className="text-center py-8">
            <HiOutlineCheck className="text-[#00dcff] mx-auto mb-2" size={32} />
            <p className="text-[#00dcff]/70 font-semibold text-sm">Admin created!</p>
          </div>
        ) : (
          <div className="space-y-3">
            <input type="text" placeholder="Username" value={username} onChange={(e) => { setUsername(e.target.value); setError(''); }} className="glass-input text-sm" />
            <div className="relative">
              <input type={showPw ? 'text' : 'password'} placeholder="Password" value={password} onChange={(e) => { setPassword(e.target.value); setError(''); }} className="glass-input text-sm pr-10" />
              <button type="button" onClick={() => setShowPw(!showPw)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/15">
                {showPw ? <HiOutlineEyeOff size={14} /> : <HiOutlineEye size={14} />}
              </button>
            </div>
            {error && <p className="text-red-400/70 text-xs bg-red-400/5 rounded-lg py-1.5 text-center">{error}</p>}
            <button onClick={handleCreate} className="btn-primary ripple w-full text-center text-sm">Create Admin</button>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
};

export default AdminDashboard;

