import { createContext, useCallback, useContext, useEffect, useState } from 'react';

/**
 * Simulated frontend-only authentication context for demo/UI development.
 * Replace with real backend API authentication in Phase 3+.
 * Plaintext passwords are never stored in localStorage.
 */
const AuthContext = createContext(null);
const SESSION_KEY = 'cryptic_session';
const USERS_KEY = 'cryptic_users';
const ADDRESSES_KEY = 'cryptic_addresses';

const SEED_USERS = [
  {
    id: 'usr-cust-1',
    fullName: 'Amina Tariq',
    email: 'customer@cryptic.demo',
    phone: '+92 300 1234567',
    role: 'customer',
    status: 'Active',
    createdAt: '2026-10-15T10:00:00.000Z',
    isSeeded: true,
  },
  {
    id: 'usr-admin-1',
    fullName: 'Zainab Raza',
    email: 'admin@cryptic.demo',
    phone: '+92 321 9876543',
    role: 'admin',
    status: 'Active',
    createdAt: '2026-10-01T09:00:00.000Z',
    isSeeded: true,
  },
];

// Demo credential verification table (in-memory only, never persisted)
const DEMO_CREDENTIALS = {
  'customer@cryptic.demo': 'Customer123!',
  'admin@cryptic.demo': 'Admin123!',
};

export function AuthProvider({ children }) {
  const [users, setUsers] = useState(() => {
    try {
      const raw = localStorage.getItem(USERS_KEY);
      return raw ? JSON.parse(raw) : SEED_USERS;
    } catch {
      return SEED_USERS;
    }
  });

  const [user, setUser] = useState(() => {
    try {
      const raw =
        localStorage.getItem(SESSION_KEY) || sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [addresses, setAddresses] = useState(() => {
    try {
      const raw = localStorage.getItem(ADDRESSES_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(ADDRESSES_KEY, JSON.stringify(addresses));
    } catch {
      // Ignore
    }
  }, [addresses]);

  useEffect(() => {
    try {
      localStorage.setItem(USERS_KEY, JSON.stringify(users));
    } catch {
      // Ignore storage quota errors
    }
  }, [users]);

  const persistSession = useCallback((profile, rememberMe = true) => {
    setUser(profile);
    try {
      if (rememberMe) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(profile));
        sessionStorage.removeItem(SESSION_KEY);
      } else {
        sessionStorage.setItem(SESSION_KEY, JSON.stringify(profile));
        localStorage.removeItem(SESSION_KEY);
      }
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  const login = useCallback(
    (email, password, rememberMe = true) => {
      const normalized = (email || '').trim().toLowerCase();
      const found = users.find((u) => u.email.toLowerCase() === normalized);
      if (!found) {
        return { ok: false, error: 'Invalid email or password.' };
      }

      const expectedDemo = DEMO_CREDENTIALS[normalized];
      if (expectedDemo && password !== expectedDemo) {
        return { ok: false, error: 'Invalid email or password.' };
      }
      if (!expectedDemo && (!password || password.length < 6)) {
        return { ok: false, error: 'Invalid email or password.' };
      }

      persistSession(found, rememberMe);
      return { ok: true, user: found };
    },
    [users, persistSession]
  );

  const register = useCallback(
    ({ fullName, email, phone }) => {
      const normalized = (email || '').trim().toLowerCase();
      if (users.some((u) => u.email.toLowerCase() === normalized)) {
        return { ok: false, error: 'An account with this email already exists.' };
      }

      const newUser = {
        id: `usr-${Date.now()}`,
        fullName: fullName.trim(),
        email: normalized,
        phone: phone.trim(),
        role: 'customer',
        status: 'Active',
        createdAt: new Date().toISOString(),
        isSeeded: false,
      };

      setUsers((prev) => [...prev, newUser]);
      persistSession(newUser, true);
      return { ok: true, user: newUser };
    },
    [users, persistSession]
  );

  const logout = useCallback(() => {
    setUser(null);
    try {
      localStorage.removeItem(SESSION_KEY);
      sessionStorage.removeItem(SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const updateProfile = useCallback(
    (updates) => {
      if (!user) return;
      const updated = { ...user, ...updates };
      setUser(updated);
      setUsers((prev) => prev.map((u) => (u.id === user.id ? updated : u)));
      try {
        if (localStorage.getItem(SESSION_KEY)) {
          localStorage.setItem(SESSION_KEY, JSON.stringify(updated));
        } else {
          sessionStorage.setItem(SESSION_KEY, JSON.stringify(updated));
        }
      } catch {
        // Ignore
      }
    },
    [user]
  );

  const userAddresses = addresses.filter((a) => a.userId === user?.id);

  const addAddress = useCallback(
    (addr) => {
      if (!user) return;
      const isFirst = !addresses.some((a) => a.userId === user.id);
      const next = {
        id: `addr-${Date.now()}`,
        userId: user.id,
        ...addr,
        isDefault: isFirst || Boolean(addr.isDefault),
      };
      setAddresses((prev) =>
        (next.isDefault
          ? prev.map((a) =>
              a.userId === user.id ? { ...a, isDefault: false } : a
            )
          : prev
        ).concat(next)
      );
    },
    [user, addresses]
  );

  const updateAddress = useCallback((id, updates) => {
    setAddresses((prev) =>
      prev.map((a) => (a.id === id ? { ...a, ...updates } : a))
    );
  }, []);

  const deleteAddress = useCallback((id) => {
    setAddresses((prev) => prev.filter((a) => a.id !== id));
  }, []);

  const setDefaultAddress = useCallback(
    (id) => {
      if (!user) return;
      setAddresses((prev) =>
        prev.map((a) =>
          a.userId === user.id ? { ...a, isDefault: a.id === id } : a
        )
      );
    },
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        users,
        setUsers,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'admin',
        login,
        register,
        logout,
        updateProfile,
        addresses: userAddresses,
        addAddress,
        updateAddress,
        deleteAddress,
        setDefaultAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
