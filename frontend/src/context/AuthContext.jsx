import React, { createContext, useContext, useState } from 'react';
import { loginApi, registerApi } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem('dk_kicks_user');
    if (!storedUser) return null;
    try {
      return JSON.parse(storedUser);
    } catch (err) {
      console.error('Failed to parse user session', err);
      localStorage.removeItem('dk_kicks_user');
      return null;
    }
  });
  const [loading] = useState(false);

  const login = async (email, password) => {
    const data = await loginApi({ email, password });
    setUser(data);
    localStorage.setItem('dk_kicks_user', JSON.stringify(data));
    return data;
  };

  const register = async (name, email, password) => {
    const data = await registerApi({ name, email, password });
    setUser(data);
    localStorage.setItem('dk_kicks_user', JSON.stringify(data));
    return data;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('dk_kicks_user');
  };

  const isAdmin = user && user.role === 'admin';

  return (
    <AuthContext.Provider
      value={{
        user,
        isAdmin,
        loading,
        login,
        register,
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
