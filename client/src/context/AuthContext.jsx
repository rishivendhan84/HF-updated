import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import api from '../api/client.js';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  // shortlist is a Set of vendor ids (strings) for quick lookup
  const [shortlist, setShortlist] = useState(() => new Set());

  // Restore session on load
  useEffect(() => {
    const token = localStorage.getItem('happy_token');
    if (!token) {
      // fall back to a guest shortlist stored locally
      const local = JSON.parse(localStorage.getItem('happy_shortlist') || '[]');
      setShortlist(new Set(local));
      setLoading(false);
      return;
    }
    api
      .me()
      .then(({ user }) => {
        setUser(user);
        setShortlist(new Set((user.shortlist || []).map(String)));
      })
      .catch(() => localStorage.removeItem('happy_token'))
      .finally(() => setLoading(false));
  }, []);

  const persistGuestShortlist = (set) => {
    localStorage.setItem('happy_shortlist', JSON.stringify([...set]));
  };

  const login = useCallback(async (email, password) => {
    const { token, user } = await api.login({ email, password });
    localStorage.setItem('happy_token', token);
    setUser(user);
    setShortlist(new Set((user.shortlist || []).map(String)));
    return user;
  }, []);

  const register = useCallback(async (name, email, password) => {
    const { token, user } = await api.register({ name, email, password });
    localStorage.setItem('happy_token', token);
    setUser(user);
    setShortlist(new Set((user.shortlist || []).map(String)));
    return user;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('happy_token');
    setUser(null);
  }, []);

  // Toggle works for both logged-in (server) and guest (localStorage) users.
  const toggleShortlist = useCallback(
    async (vendorId) => {
      const id = String(vendorId);
      if (user) {
        const { shortlist: ids } = await api.toggleShortlist(id);
        setShortlist(new Set(ids.map(String)));
      } else {
        setShortlist((prev) => {
          const next = new Set(prev);
          if (next.has(id)) next.delete(id);
          else next.add(id);
          persistGuestShortlist(next);
          return next;
        });
      }
    },
    [user]
  );

  const isShortlisted = useCallback((id) => shortlist.has(String(id)), [shortlist]);

  const value = {
    user,
    loading,
    login,
    register,
    logout,
    shortlist,
    isShortlisted,
    toggleShortlist,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
