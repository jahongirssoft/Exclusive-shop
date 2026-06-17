import React, { createContext, useState, useEffect, useCallback } from 'react';

// localStorage keys
const ADMIN_USER_KEY = 'adminUser'; // {email, password}
const ADMIN_AUTH_KEY = 'adminAuth'; // boolean

export const AdminAuthContext = createContext({
  isAuthenticated: false,
  login: async () => {},
  logout: () => {},
  register: async () => {},
});

export const AdminAuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Load auth state on mount
  useEffect(() => {
    const stored = localStorage.getItem(ADMIN_AUTH_KEY);
    if (stored === 'true') setIsAuthenticated(true);
  }, []);

  const login = useCallback((email, password) => {
    // Hardcoded admin credentials
    const ADMIN_EMAIL = 'admin@gmail.com';
    const ADMIN_PASS = '12345';
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
      setIsAuthenticated(true);
      localStorage.setItem(ADMIN_AUTH_KEY, 'true');
      // Store admin user for completeness (optional)
      localStorage.setItem(ADMIN_USER_KEY, JSON.stringify({ email, password }));
      return true;
    }
    return false;
  }, []);

  const logout = useCallback(() => {
    setIsAuthenticated(false);
    localStorage.removeItem(ADMIN_AUTH_KEY);
  }, []);

  const register = useCallback((email, password) => {
    const user = { email, password };
    localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(user));
    setIsAuthenticated(true);
    localStorage.setItem(ADMIN_AUTH_KEY, 'true');
    return true;
  }, []);

  return (
    <AdminAuthContext.Provider value={{ isAuthenticated, login, logout, register }}>
      {children}
    </AdminAuthContext.Provider>
  );
};
