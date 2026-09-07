import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedToken = localStorage.getItem('arctos_token');
    const storedUser = localStorage.getItem('arctos_user');

    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
        // Verify with backend silently
        api.getMe().then(freshUser => {
          if (freshUser) {
            setUser(freshUser);
            localStorage.setItem('arctos_user', JSON.stringify(freshUser));
          }
        }).catch(() => {
          // Keep offline profile
        });
      } catch (e) {
        localStorage.removeItem('arctos_token');
        localStorage.removeItem('arctos_user');
      }
    }
    setLoading(false);
  }, []);

  const login = async (username, password, rememberMe = false) => {
    const res = await api.login(username, password, rememberMe);
    if (res && res.token) {
      setToken(res.token);
      setUser(res.user);
      localStorage.setItem('arctos_token', res.token);
      localStorage.setItem('arctos_user', JSON.stringify(res.user));
      return res.user;
    }
    throw new Error('Authentication response missing token');
  };

  const logout = async () => {
    try {
      await api.logout();
    } catch (e) {
      // ignore
    }
    setToken(null);
    setUser(null);
    localStorage.removeItem('arctos_token');
    localStorage.removeItem('arctos_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!token,
        loading,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
