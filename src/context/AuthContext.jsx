import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { fetchCurrentAdmin, loginAdmin, logoutAdmin } from '../data/itineraryApi';

const STORAGE_KEY = 'pg.adminToken';
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(STORAGE_KEY));
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState(token ? 'loading' : 'guest');

  useEffect(() => {
    if (!token) {
      setUser(null);
      setStatus('guest');
      return;
    }

    let isMounted = true;
    setStatus('loading');
    fetchCurrentAdmin(token)
      .then((data) => {
        if (!isMounted) return;
        setUser(data.user);
        setStatus('authenticated');
      })
      .catch(() => {
        if (!isMounted) return;
        localStorage.removeItem(STORAGE_KEY);
        setToken(null);
        setUser(null);
        setStatus('guest');
      });

    return () => {
      isMounted = false;
    };
  }, [token]);

  const login = useCallback(async (credentials) => {
    const data = await loginAdmin(credentials);
    localStorage.setItem(STORAGE_KEY, data.token);
    setToken(data.token);
    setUser(data.user);
    setStatus('authenticated');
    return data.user;
  }, []);

  const logout = useCallback(async () => {
    const currentToken = token;
    localStorage.removeItem(STORAGE_KEY);
    setToken(null);
    setUser(null);
    setStatus('guest');
    if (currentToken) {
      try {
        await logoutAdmin(currentToken);
      } catch {
        // The local session is already cleared.
      }
    }
  }, [token]);

  return (
    <AuthContext.Provider value={{ token, user, status, isAuthenticated: status === 'authenticated', login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
