import { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

// Simple hash function for client-side password verification
const hashPassword = async (password) => {
  const encoder = new TextEncoder();
  const data = encoder.encode(password + 'shivansh_salt_2024');
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
};

// Default admin - hashed on first load
const DEFAULT_ADMIN_USERNAME = 'Shivansh';

const initializeAdmins = async () => {
  const stored = localStorage.getItem('admin_users');
  if (stored) return JSON.parse(stored);

  // Create default admin
  const hashedPw = await hashPassword('Dixitdevesh@(09)');
  const defaultAdmins = [
    {
      id: 1,
      username: DEFAULT_ADMIN_USERNAME,
      passwordHash: hashedPw,
      role: 'superadmin',
      createdAt: new Date().toISOString()
    }
  ];
  localStorage.setItem('admin_users', JSON.stringify(defaultAdmins));
  return defaultAdmins;
};

export const AuthProvider = ({ children }) => {
  const [admin, setAdmin] = useState(null);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const init = async () => {
      const adminList = await initializeAdmins();
      setAdmins(adminList);

      // Check for existing session
      const session = sessionStorage.getItem('admin_session');
      if (session) {
        try {
          const parsed = JSON.parse(session);
          // Verify session is valid
          const validAdmin = adminList.find(a => a.id === parsed.id);
          if (validAdmin) {
            setAdmin(validAdmin);
          }
        } catch {}
      }
      setLoading(false);
    };
    init();
  }, []);

  const login = async (username, password) => {
    const hashedPw = await hashPassword(password);
    const foundAdmin = admins.find(
      a => a.username === username && a.passwordHash === hashedPw
    );

    if (foundAdmin) {
      setAdmin(foundAdmin);
      sessionStorage.setItem('admin_session', JSON.stringify({
        id: foundAdmin.id,
        username: foundAdmin.username,
        role: foundAdmin.role,
        loginTime: new Date().toISOString()
      }));
      return { success: true };
    }
    return { success: false, error: 'Invalid username or password' };
  };

  const logout = () => {
    setAdmin(null);
    sessionStorage.removeItem('admin_session');
  };

  const createAdmin = async (username, password) => {
    if (!admin || admin.role !== 'superadmin') {
      return { success: false, error: 'Only superadmins can create new admins' };
    }

    if (admins.find(a => a.username === username)) {
      return { success: false, error: 'Username already exists' };
    }

    const hashedPw = await hashPassword(password);
    const newAdmin = {
      id: Date.now(),
      username,
      passwordHash: hashedPw,
      role: 'admin',
      createdAt: new Date().toISOString()
    };

    const updated = [...admins, newAdmin];
    setAdmins(updated);
    localStorage.setItem('admin_users', JSON.stringify(updated));
    return { success: true };
  };

  const deleteAdmin = (adminId) => {
    if (!admin || admin.role !== 'superadmin') {
      return { success: false, error: 'Only superadmins can delete admins' };
    }

    if (adminId === admin.id) {
      return { success: false, error: 'Cannot delete yourself' };
    }

    const updated = admins.filter(a => a.id !== adminId);
    setAdmins(updated);
    localStorage.setItem('admin_users', JSON.stringify(updated));
    return { success: true };
  };

  return (
    <AuthContext.Provider value={{
      admin,
      admins,
      loading,
      login,
      logout,
      createAdmin,
      deleteAdmin,
      isAuthenticated: !!admin,
      isSuperAdmin: admin?.role === 'superadmin'
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
